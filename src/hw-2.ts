type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

interface OrderResponse {
    readonly orderId:  string, 
    status: OrderStatus, 
    items: OrderItem[], 
    totalAmount: number, 
    comment?: string
}

interface OrderItem {
    readonly productId: number, 
    title: string,
    price: number, 
    quantity: number, 
    discount?: number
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
      discount: 150
    },
    {
      productId: 205,
      title: "Механическая клавиатура",
      price: 3500,
      quantity: 1
    },
    {
      productId: 310,
      title: "Коврик для мыши XL",
      price: 600,
      quantity: 2
    },
  ],
   totalAmount: 3
}


function printOrderSummary(order: OrderResponse): void{
    console.log(`№Заказа: ${mockOrder.orderId}`);
    console.log(`Статус: ${mockOrder.status}`);
    console.log(`Количество товара: ${mockOrder.items.length}`);
    if (mockOrder.comment){
        console.log(`Коментарий: ${mockOrder.comment}`);
    } else {
         console.log("Без комментария"); 
    }
}

printOrderSummary(mockOrder);