const filterArray = <T>(array: T[], fn: (item: T) => boolean): T[] => {
  // code
  return array.filter((f) => fn(f))
}

// Пример 1: Фильтрация чисел
const numbers = [1, 2, 3, 4, 5]
const isEven = (num: number) => num % 2 === 0

console.log(filterArray(numbers, isEven)) // [2, 4]

// Пример 2: Фильтрация строк
const words = ["hello", "world", "typescript"]
const startsWithT = (word: string) => word.startsWith("t")

console.log(filterArray(words, startsWithT)) // ["typescript"]
