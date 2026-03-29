function CalculateIMC(height, weight) {
  const IMC = weight / (height * height);

  console.log(`Seu IMC é: ${IMC}`);
}

const result = CalculateIMC(162, 80);

if (result < 18.5) {
  console.log("abaixo do peso");
} else if (result >= 18.5 && result <= 24.9) {
  console.log("normal");
} else if (result >= 25 && result <= 29.9) {
  console.log("sobrepeso");
} else {
  console.log("obesidade");
}
