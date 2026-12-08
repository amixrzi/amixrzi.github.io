import { useCallback, useEffect, useRef, useState } from 'react'

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T; stale: boolean }
  | { status: 'error'; error: Error }

/** Runs an async loader once on mount and exposes a retry handle. */
export function useAsync<T>(loader: () => Promise<{ data: T; stale: boolean }>) {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' })
  const loaderRef = useRef(loader)
  loaderRef.current = loader

  const run = useCallback(() => {
    let active = true
    setState({ status: 'loading' })
    loaderRef
      .current()
      .then((r) => active && setState({ status: 'success', data: r.data, stale: r.stale }))
      .catch((e: unknown) => active && setState({ status: 'error', error: e instanceof Error ? e : new Error('Unknown error') }))
    return () => {
      active = false
    }
  }, [])

  useEffect(() => run(), [run])
  return { state, retry: run }
}
