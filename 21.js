function pot(base, expo) {
  if (expo === 1) {
    return base;
  }

  return base * pot(base, expo - 1);
}

console.log(pot(3, 4));
