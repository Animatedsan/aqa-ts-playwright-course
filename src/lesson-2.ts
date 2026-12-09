// 1. Вспомогательный тип (только TS) — ограничиваем допустимые роли
type UserRole = "admin" | "moderator" | "user";

// 2. Интерфейс для вложенного объекта profile (только TS)
interface UserProfile {
  firstName: string;
  lastName?: string; // Знак '?' — поле необязательное, его нет в JSON выше, и TS не выдаст ошибку
  phone: string;
}

// 3. Главный интерфейс ответа API (только TS)
interface UserResponse {
  readonly id: number;        // readonly — нельзя изменить id после получения ответа
  username: string;
  email: string;
  role: UserRole;             // Используем наш тип UserRole
  isActive: boolean;
  profile: UserProfile;       // Вкладываем один интерфейс в другой
  permissions: string[];
}

// 4. Применяем интерфейс к реальному объекту
const apiUser: UserResponse = {
  id: 101,
  username: "qa_master",
  email: "qa@test.com",
  role: "admin",
  isActive: true,
  profile: {
    firstName: "Alex",
    phone: "+380991234567"
  },
  permissions: ["read", "write", "delete"]
};

// apiUser.id = 200; // Ошибка TS: Cannot assign to 'id' because it is a read-only property
console.log(`Пользователь: ${apiUser.username}, Имя: ${apiUser.profile.firstName}`);