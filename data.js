let allePokemon = [];

const typeKleuren = {
  fire: "#FF7043",
  water: "#0288D1",
  grass: "#388E3C",
  electric: "#F9A825",
  psychic: "#C2185B",
  normal: "#757575",
  poison: "#7B1FA2",
  flying: "#1565C0",
  ground: "#6D4C41",
  rock: "#8D6E63",
  bug: "#689F38",
  ghost: "#512DA8",
  steel: "#B0BEC5",
  ice: "#4FC3F7",
  dragon: "#D32F2F",
  dark: "#212121",
  fairy: "#F06292",
  fighting: "#5bff09",
}


async function getAllePokemon() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data = await response.json();
  
  data.results.forEach(pokemon => {
    getPokemon(pokemon.name);
  });
}


async function getPokemon(naam) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${naam}`);
  const data = await response.json();
  
  allePokemon.push(data);
  renderKaart(data);
}


async function getDescription(naam) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${naam}`);
  const data = await response.json();

  const description = data.flavor_text_entries.find(entry => entry.language.name === "en").flavor_text;
  return description; 
}

async function toonDetail(naam) {

  const beschrijving = await getDescription(naam);

  const pokemon = allePokemon.find(p => p.name === naam);

  document.getElementById("popup-content").style.background =
  typeKleuren[pokemon.types[0].type.name];

  document.getElementById("popup-naam").textContent = pokemon.name;

  document.getElementById("popup-img").src =
    pokemon.sprites.front_default;

  document.getElementById("popup-beschrijving").textContent =
    beschrijving;

  document.getElementById("popup").classList.remove("verborgen");
}

function sluitPopup() {
  document.getElementById("popup")
    .classList.add("verborgen");
}

getAllePokemon();

const zoekKnop = document.getElementById("zoek-knop");


zoekKnop.addEventListener("click", () => {
  const zoekInput = document.getElementById("zoekinput").value.toLowerCase();
  
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  
  const gefilterd = allePokemon.filter(p => p.name.includes(zoekInput));
  gefilterd.forEach(p => renderKaart(p));
});

function renderKaart(data) {
  const grid = document.getElementById("grid");  
  grid.innerHTML += `
    <div onclick="toonDetail('${data.name}')" class="card">
      <img src="${data.sprites.front_default}" />
      <p>#${data.id}</p>
      <p>Type:${data.types.map(t => `
        <span style="background: ${typeKleuren[t.type.name]}; color: white; padding: 2px 8px; border-radius: 10px;">
            ${t.type.name}
        </span>
        `).join("")}</p>
      <h2>${data.name}</h2>
    </div>
  `;
}



