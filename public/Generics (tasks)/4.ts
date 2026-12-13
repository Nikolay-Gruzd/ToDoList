type Field<T = string> = { name: string; value: T; error: string | null } // code

// Пример 1: тип по умолчанию — value строка
const login: Field = { name: "login", value: "", error: null }

// Пример 2: value число
const age: Field<number> = { name: "age", value: 18, error: null }

// Пример 3: value boolean
const rememberMe: Field<boolean> = { name: "rememberMe", value: false, error: "Required" }

// Пример 4: ошибка типов — по умолчанию value должно быть строкой
const password: Field<number> = { name: "password", value: 123, error: null } // ❌
