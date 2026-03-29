function sumNumbers(n) {
  let sum = 0;
  let pares = 1;
  let impares = 0;
  for (let index = 0; index <= n; index++) {
    sum += index;
    if (sum % 2 === 0) {
      pares++;
    } else {
      impares++;
    }
  }

  console.log(sum);
  console.log("pares" + pares);
  console.log("imapres" + impares);
}

sumNumbers(10);
