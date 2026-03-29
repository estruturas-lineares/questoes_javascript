function fat(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  console.log(result);
}

fat(5);
