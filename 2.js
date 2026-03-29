function CalculateIMC(height, weight) {
  const IMC = weight / (height * height);

  console.log(`Seu IMC é: ${IMC}`);
}

CalculateIMC(162, 80);
