type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

interface OrderItem {
  readonly productId: number;
  title: string;
  price: number;
  quantity: number;
  discount?: number;
}

interface OrderResponse {
  readonly orderId: string;
  status: OrderStatus;
  items: OrderItem[];
  totalAmount: number;
  comment?: string;
}

const mockOrder: OrderResponse = {
  orderId: "ORD-2026-8841",
  status: "paid",
  items: [
    {
      productId: 101,
      title: "Беспроводная мышь",
      price: 1200,
      quantity: 1,
      discount: 150,
    },
    {
      productId: 205,
      title: "Механическая клавиатура",
      price: 3500,
      quantity: 1,
    },
    {
      productId: 310,
      title: "Коврик для мыши XL",
      price: 600,
      quantity: 2,
    },
  ],
  totalAmount: 5750,
};

function printOrderSummary(order: OrderResponse): void {
  console.log(`№ Заказа: ${order.orderId}`);
  console.log(`Статус: ${order.status}`);
  console.log(`Количество позиций: ${order.items.length}`);
  console.log(`Итоговая сумма: ${order.totalAmount}`);

  if (order.comment) {
    console.log(`Комментарий: ${order.comment}`);
  } else {
    console.log("Без комментария");
  }
}

printOrderSummary(mockOrder);