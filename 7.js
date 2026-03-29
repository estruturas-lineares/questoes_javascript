function isEven(number) {
  if (number % 2 === 0) {
    console.log("par");
  } else {
    console.log("impar");
  }

  if (number < 0) {
    console.log("negativo");
  } else if (number === 0) {
    console.log("zero");
  } else {
    console.log("positivo");
  }
}

isEven(19);
