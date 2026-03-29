function piramid(n) {
  let spaces;
  let aesteriscs;
  for (let i = 1; i <= n; i++) {
    spaces = " ".repeat(n - i);
    aesteriscs = "*".repeat(2 * i - 1);
    console.log(spaces + aesteriscs);
  }
}

piramid(4);
