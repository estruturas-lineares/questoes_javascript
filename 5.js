function Calculator(operation) {
  const number1 = Number(operation.split(",")[0]);
  const operationSignal = operation.split(",")[1];
  const number2 = Number(operation.split(",")[2]);

  switch (operationSignal) {
    case "+":
      return number1 + number2;

    case "-":
      return number1 - number2;
    case "/":
      return number1 / number2;
    case "*":
      return number1 * number2;
    default:
      return "OPerador nao encontrfado";
  }
}

console.log(Calculator("12,+,8"));
console.log(Calculator("12,-,8"));
console.log(Calculator("12,/,8"));
console.log(Calculator("12,*,8"));
console.log(Calculator("12,2,8"));
