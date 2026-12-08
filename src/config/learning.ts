/**
 * Module folders that exist in https://github.com/amixrzi/JsLearningJourney.
 * Only the folder names are taken from the repository; nothing here is a grade or a percentage.
 */
export interface LearningModule {
  number: string
  title: string
  topics: string
  state: 'documented' | 'in-progress'
}

export const learningModules: LearningModule[] = [
  { number: '01', title: 'Fundamentals I', topics: 'Values, types, operators, conditionals', state: 'documented' },
  { number: '02', title: 'Fundamentals II', topics: 'Functions, arrays, objects, loops', state: 'documented' },
  { number: '03', title: 'Developer Skills', topics: 'Problem-solving workflow', state: 'documented' },
  { number: '04', title: 'HTML and CSS', topics: 'Markup and styling basics', state: 'documented' },
  { number: '05', title: 'Guess My Number', topics: 'First DOM project', state: 'documented' },
  { number: '06', title: 'Modal', topics: 'DOM manipulation, events', state: 'documented' },
  { number: '07', title: 'Pig Game', topics: 'Game state and logic', state: 'documented' },
  { number: '08', title: 'Behind the Scenes', topics: 'How JavaScript works', state: 'documented' },
  { number: '09', title: 'Data Structures and Operators', topics: 'Destructuring, sets, maps, strings', state: 'documented' },
  { number: '10', title: 'Functions', topics: 'Closures, bind, callbacks, IIFE', state: 'documented' },
  { number: '11', title: 'Arrays: Bankist', topics: 'map, filter, reduce, sorting', state: 'documented' },
  { number: '12', title: 'Numbers, Dates, Timers', topics: 'BigInt, Intl, timers', state: 'documented' },
  { number: '13', title: 'Advanced DOM: Bankist', topics: 'Advanced DOM patterns', state: 'documented' },
  { number: '14', title: 'OOP', topics: 'Classes, inheritance, private fields, chaining', state: 'documented' },
  { number: '15', title: 'Mapty', topics: 'Geolocation API', state: 'in-progress' },
]

export const journeyRepo = { name: 'JsLearningJourney', url: 'https://github.com/amixrzi/JsLearningJourney' }
