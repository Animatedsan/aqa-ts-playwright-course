interface Task {
  readonly id: number;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  isCompleted: boolean;
}

type CreateTaskDto = Omit<Task, "id">
type UpdateTaskDto = Partial<CreateTaskDto>

interface ApiResponse<T> {
  statusCode: number,
  payload: T
}

function wrapInResponse<T>(data: T, statusCode: number = 200): ApiResponse<T> {
  return {
    statusCode: statusCode,
    payload: data,
  };
}


function buildTask(
  overrides: Partial<CreateTaskDto> = {}
): CreateTaskDto {
  const defaultTask: CreateTaskDto = {
    title: "Default task",
    description: "Test",
    priority: "medium",
    isCompleted: false,
  };

  return {
    ...defaultTask,
    ...overrides,
  };
}


const urgentTask = buildTask({
  priority: "high",
  isCompleted: true,
});

const response = wrapInResponse(urgentTask, 201);

console.log(response);




interface ApiCardResponse<T> {
  data: T
}

function cardInResponse<T>(data: T): ApiCardResponse<T> {
  return {
    data: data,
  };
}

interface BankCard {
  readonly cardId: string;
  holderName: string;
  currency: "UAH" | "USD" | "EUR";
  balance: number;
  isBlocked: boolean;
}

type CreateCardDto = Omit<BankCard, "cardId">

function buildCard(overrides: Partial<CreateCardDto> = {}): CreateCardDto {
    const defaultCard: CreateCardDto = {
        holderName: "VASYA",
        currency: "UAH",
        balance: 2056,
        isBlocked: false
    }

    return{
        ...defaultCard,
        ...overrides
    }
}


const premiumCard = buildCard({
  currency: "USD",
  balance: 50000
});

const blockedCard = buildCard({
  isBlocked: true
});


console.log("Дефолтна карта:", buildCard());
console.log("Преміальна карта:", premiumCard);
console.log("Заблокована карта:", blockedCard);
