import styles from "./page.module.css";

type PokemonList = {
  results: { name: string; url: string }[];
};

// description de Pokemon complet
type Pokemon = {
  id: number;
  name: string;
  types: {
    type: {
      name: string;
    };
  }[];
};

// Récupère les 18 types en une seule salve pour associer chaque nom à son type principal
async function fetchTypeMap(): Promise<Record<string, string>> {
  const typeIds = Array.from({ length: 18 }, (_, i) => i + 1);
  const typeResponses = await Promise.all(
    typeIds.map((id) =>
      fetch(`https://pokeapi.co/api/v2/type/${id}`).then((r) => r.json())
    )
  );

  const map: Record<string, string> = {};
  for (const t of typeResponses) {
    for (const entry of t.pokemon) {
      if (!map[entry.pokemon.name]) {
        map[entry.pokemon.name] = t.name;
      }
    }
  }
  return map;
}

// chercher les pokemon rapidement avec leurs couleurs de type
async function fetchPokemons() {
  const [res, typeMap] = await Promise.all([
    fetch("https://pokeapi.co/api/v2/pokemon?limit=100"),
    fetchTypeMap(),
  ]);

  const data: PokemonList = await res.json();

  const details: Pokemon[] = data.results.map((p) => {
    const parts = p.url.split("/").filter(Boolean);
    const id = Number(parts[parts.length - 1]);
    const mainType = typeMap[p.name] ?? "normal";

    return {
      id,
      name: p.name,
      types: [{ type: { name: mainType } }],
    };
  });
  return details;
}

export default async function Page() {
  const pokemons = await fetchPokemons();

  return (
    <div className={styles.page}>
      <main className={styles.pokedexMain}>
        <div className={styles.headerRow}>
          <h1>Pokédex</h1>
          <span className={styles.signature}>RVL</span>
        </div>
        <p>The first 100 pokemons, straight from PokéAPI.</p>
        <div className={styles.pokedexGrid}>
          {pokemons.map((pokemon) => {
            const paddedId = `#${String(pokemon.id).padStart(3, "0")}`;
            const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
            const mainType = pokemon.types[0]?.type.name ?? "normal";
            const typeClass = styles[`type_${mainType}`] ?? styles.type_normal;

            return (
              <div key={pokemon.id} className={`${styles.card} ${typeClass}`}>
                <span className={styles.cardId}>{paddedId}</span>
                <img src={imgUrl} alt={pokemon.name} className={styles.cardImg} />
                <h3 className={styles.cardName}>{pokemon.name}</h3>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}