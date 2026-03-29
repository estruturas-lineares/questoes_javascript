function thisTriangleIsValid(a, b, c) {
  if (a < b + c && b < a + c && c < b + a) {
    return "Valido";
  } else {
    return "Iválido";
  }
}

const triangle = thisTriangleIsValid(1, 2, 10);
console.log(triangle);
