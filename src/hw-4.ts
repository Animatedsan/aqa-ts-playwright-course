
interface PaymentResult {
    transactionId: string;
    status: "success" | "failed";
    amount: number;
}



function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function processPayment(amount: number): Promise<PaymentResult> {
    await wait(1000);

    if (amount <= 0){
        throw new Error("Cумма платежа должна быть больше нуля");
    } 

    if (amount > 10000) {
        return { transactionId: "TX-000", status: "failed", amount }
    } else {
         return { transactionId: "TX-777", status: "success", amount } 
    }
}


async function testPayments(): Promise<void> {
  try {
    console.log("Успешно получен:", await processPayment(500));
    console.log("Успешно получен:", await processPayment(15000));

    await processPayment(-50);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Тест поймал ожидаемую ошибку:", error.message);
    } else {
      console.error("Неизвестная ошибка:", error);
    }
  }
}

testPayments();

