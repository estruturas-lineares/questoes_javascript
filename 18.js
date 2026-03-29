const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");
async function findNumber() {
  const rl = readline.createInterface({ input, output });

  const secret = Math.floor(Math.random() * 10) + 1;
  console.log(secret);
  const chances = [];
  let n = 0;
  while (n !== secret) {
    const resposta = await rl.question("Seu palpite: ");
    palpite = parseInt(resposta);
    chances.push(n);
    if (palpite !== secret) {
      console.log("Errado! Tente novamente.");
    }
    console.log(`Acertou em ${chances.length} tentativas`);
  }

  rl.close();
}

findNumber();
