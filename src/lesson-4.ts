interface User {
  id: number;
  name: string;
}

// 1. Асинхронная функция, которая ничего не возвращает (только TS: Promise<void>)
// Имитируем задержку сети (аналог sleep)
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 2. Асинхронная функция, которая возвращает объект User (только TS: Promise<User>)
async function fetchUserById(id: number): Promise<User> {
  console.log(`Отправляем GET /users/${id}...`);
  await delay(1000); // Ждем 1 секунду

  if (id <= 0) {
    throw new Error("Некорректный ID пользователя!");
  }

  return {
    id: id,
    name: "Alex QA",
  };
}

// 3. Запуск и безопасная обработка ошибок через try/catch
async function runTest(): Promise<void> {
  try {
    const user = await fetchUserById(42); // TS знает, что user имеет тип User!
    console.log("Успешно получен:", user.name);

    // Пробуем вызвать с ошибкой
    await fetchUserById(-1);
  } catch (error) {
    // В строгом TS error имеет тип unknown, поэтому проверяем через instanceof (это уже обычный JS)
    if (error instanceof Error) {
      console.error("Тест поймал ожидаемую ошибку:", error.message);
    } else {
      console.error("Неизвестная ошибка:", error);
    }
  }
}

runTest();