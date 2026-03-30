const botao = document.getElementById("btnBuscar");

botao.addEventListener("click", buscarPokemon);

async function buscarPokemon() {
  const nome = document.getElementById("pokemonInput").value.toLowerCase();
  const url = `https://pokeapi.co/api/v2/pokemon/${nome}`;

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "Carregando...";

  try {
    const resposta = await fetch(url);

    if (!resposta.ok) {
      throw new Error("Pokémon não encontrado");
    }

    const dados = await resposta.json();

  
    const nomePokemon = dados.name;
    const id = dados.id;
    const imagem = dados.sprites.front_default;
    const tipo = dados.types[0].type.name;
    const moves = dados.moves.slice(0, 3);

   
    resultado.innerHTML = `
      <div class="card">
        <h2>${nomePokemon.toUpperCase()}</h2>
        <img src="${imagem}">
        <p><strong>ID:</strong> ${id}</p>
        <p><strong>Tipo:</strong> ${tipo}</p>

        <h3>Ataques:</h3>
        <ul>
          ${moves.map(m => `<li>${m.move.name}</li>`).join("")}
        </ul>
      </div>
    `;

  } catch (erro) {
    resultado.innerHTML = `<p>${erro.message}</p>`;
  }
}