import Link from "next/link";
import SearchBar from "./searchBar";
import styles from "./page.module.css";

type PokemonItem = {
  name: string;
  url: string;
};

type Props = {
  searchParams: Promise<{ q?: string }>;
}

export default async function Page({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();

  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data: { results: PokemonItem[] } = await response.json();

  const pokemons = data.results
    .map((p) => {
      const id = Number(p.url.split("/").filter(Boolean).pop());
      return { id, name: p.name };
    })
    .filter((p) => !query || p.name.includes(query) || String(p.id) === query);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Pokédex</h1>
        <SearchBar defaultValue={q} />
      </header>


      <div className={styles.grid}>
        {pokemons.map((pokemon) => {
          const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

          return (
            <Link
              key={pokemon.id}
              href={`/pokemon/${pokemon.id}`}
              className={styles.card}>
              <span>#{String(pokemon.id).padStart(3, "0")}</span>
              <img src={imgUrl} alt={pokemon.name} />
              <h2>{pokemon.name}</h2>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
