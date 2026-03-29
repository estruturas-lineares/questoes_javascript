function CalculateIMC(height, weight) {
  const heightInMeters = height > 3 ? height / 100 : height;

  const imc = weight / (heightInMeters * heightInMeters);

  console.log(`Seu IMC é: ${imc.toFixed(2)}`);
}

CalculateIMC(162, 80);
