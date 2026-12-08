import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '../../config/site'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-accent">07</span>
            <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
            Contact
          </p>
          <h2 id="contact-title" className="display mt-8 max-w-4xl text-5xl sm:text-7xl md:text-8xl">
            Let's build something <em className="text-accent">dependable.</em>
          </h2>
          <p className="mt-8 max-w-xl text-lg text-muted">
            I'm happy to talk about backend work, internships, junior roles or freelance projects. The quickest way to reach me is through GitHub.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href={site.email ? `mailto:${site.email}` : site.github.url} external={!site.email} icon={site.email ? <Mail className="h-4 w-4" aria-hidden="true" /> : <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}>
              {site.email ? 'Send an email' : 'Reach me on GitHub'}
            </Button>
            <Button href={site.github.url} variant="ghost" external icon={<GithubIcon className="h-4 w-4" />}>
              github.com/{site.github.username}
            </Button>
            {site.linkedin && (
              <Button href={site.linkedin} variant="ghost" external icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}>
                LinkedIn
              </Button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
