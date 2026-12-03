// 1. Создаем литеральный тип для окружения
type Environment = "dev" | "stage" | "prod";

// 2. Объявляем переменные
const env: Environment = "stage";
const retries: number = 4;
const browsers: string[] = ["chromium", "firefox"];
const viewport: [number, number] = [1920, 1080];
let apiToken: string | null = "you in";

// 3. Функция с типом возврата void (ничего не возвращает, только печатает в консоль)
function printTestConfig(
  env: Environment,
  retries: number,
  browsers: string[],
  viewport: [number, number],
  apiToken: string | null
): void {
  console.log(`Env: ${env}`);
  console.log(`Retries: ${retries}`);
  console.log(`Browsers: ${browsers.join(", ")}`);
  console.log(`Viewport: ${viewport[0]}x${viewport[1]}`);

  if (apiToken !== null) {
    console.log("Auth: Token provided");
  } else {
    console.log("Auth: Anonymous mode");
  }
}

// 4. Вызываем функцию
printTestConfig(env, retries, browsers, viewport, apiToken);