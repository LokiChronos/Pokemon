const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function buscarPokemon(nome) {
  const url = `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Pokémon não encontrado");
    }

    const data = await response.json();

    const nomePokemon = data.name;
    const tipos = data.types.map(t => t.type.name).join(", ");
    const imagem = data.sprites.front_default;

    console.log("\n=== Resultado ===");
    console.log("Nome:", nomePokemon);
    console.log("Tipo(s):", tipos);
    console.log("Imagem:", imagem);

  } catch (error) {
    console.log("Erro:", error.message);
  }
}

// Entrada do usuário
rl.question("Digite o nome do Pokémon: ", (resposta) => {
  buscarPokemon(resposta).then(() => rl.close());
});