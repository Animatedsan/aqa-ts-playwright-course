// Базовый интерфейс пользователя, который возвращает сервер
interface User {
  readonly id: number;
  username: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
}

// --- 1. УТИЛИТАРНЫЕ ТИПЫ (только TS) ---

// Omit: для создания пользователя через POST /users нам не нужен id (его выдаст БД)
type CreateUserDto = Omit<User, "id">;

// Pick: для логина нужны только email и username (условно)
type UserPreview = Pick<User, "id" | "username">;

// Partial: для PATCH-запроса (частичное обновление) все поля необязательны
type UpdateUserDto = Partial<CreateUserDto>;

// --- 2. ДЖЕНЕРИКИ (только TS) ---

// Универсальная обертка для ответа API (в реальных проектах сервер часто оборачивает данные в { data: ..., status: ... })
// <T> здесь — тип полезной нагрузки, который мы подставим позже
interface ApiResponse<T> {
  status: number;
  success: boolean;
  data: T;
}

// Теперь используем один и тот же интерфейс для разных сущностей:
const singleUserResponse: ApiResponse<User> = {
  status: 200,
  success: true,
  data: {
    id: 1,
    username: "alex_qa",
    email: "alex@test.com",
    role: "admin",
    isActive: true,
  },
};

const usersListResponse: ApiResponse<UserPreview[]> = {
  status: 200,
  success: true,
  data: [
    { id: 1, username: "alex_qa" },
    { id: 2, username: "ivan_dev" },
  ],
};

// --- 3. ФАБРИКА ТЕСТОВЫХ ДАННЫХ (Partial + Spread оператор из JS) ---
// Принимает только те поля, которые мы хотим переопределить в конкретном тесте
function createMockUser(overrides: Partial<CreateUserDto> = {}): CreateUserDto {
  const defaultUser: CreateUserDto = {
    username: "default_user",
    email: "default@test.com",
    role: "user",
    isActive: true,
  };

  return {
    ...defaultUser,
    ...overrides, // Перезаписываем дефолтные поля переданными значениями
  };
}

const adminUser = createMockUser({ username: "super_admin", role: "admin" });
const blockedUser = createMockUser({ isActive: false });

console.log("Admin:", adminUser);
console.log("Blocked:", blockedUser);