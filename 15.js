function fib(n) {
  let total = 0;
  let first = 0;
  let second = 1;
  console.log(first);
  console.log(second);
  for (let i = 0; i <= n; i++) {
    total = first + second;
    first = second;
    second = total;
    console.log(total);
  }
}

fib(5);
