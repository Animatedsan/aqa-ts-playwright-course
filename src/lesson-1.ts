// 1. Примитивы: string, number, boolean
const baseUrl: string = "https://api.example.com";
const timeoutMs: number = 5000;
const isHeadless: boolean = true;

// 2. Массивы (два равнозначных способа записи)
const allowedStatuses: number[] = [200, 201, 204];
const testTags: Array<string> = ["smoke", "regression", "auth"];

// 3. Кортеж (Tuple) — массив фиксированной длины со строгим порядком типов
// Удобно для кредов, заголовков или размеров окна
const adminCredentials: [string, string] = ["admin@test.com", "Qwerty123!"];
const responsePair: [number, string] = [404, "Not Found"];

// 4. Union-тип (объединение через |) — переменная может принимать один из указанных типов
let testCaseId: number | string = 1042;
testCaseId = "TC-1042"; // Валидно!
// testCaseId = true;   // Ошибка TS: Type 'boolean' is not assignable to type 'string | number'

// 5. Литеральные типы — ограничиваем конкретными значениями
// Идеально для HTTP-методов, ролей пользователей или тестовых окружений
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
const method: HttpMethod = "POST";

// 6. any vs unknown
// any — отключает проверку типов (в коммерческом коде считается плохой практикой)
// unknown — безопасный аналог any: заставляет сначала проверить тип (Type Narrowing)
let rawResponse: unknown = '{"status": "ok"}';

if (typeof rawResponse === "string") {
  console.log("Длина ответа:", rawResponse.length); // Здесь TS уже точно знает, что это string
}

// 7. Типизация параметров и возвращаемого значения функции
function formatEndpoint(path: string, version: number = 1): string {
  return `${baseUrl}/v${version}${path}`;
}

console.log(formatEndpoint("/users"));