import Link from "next/link";
import styles from "./page.module.css";

type PokemonItem = {
  name: string;
  url: string;
};

export default async function Page() {
  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=100");
  const data: { results: PokemonItem[] } = await response.json();

  return (
    <main className={styles.page}>
      <h1>Pokédex</h1>

      <div className={styles.grid}>
        {data.results.map((pokemon) => {
          const id = Number(pokemon.url.split("/").filter(Boolean).pop());
          const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

          return (
            <Link key={id} href={`/pokemon/${id}`} className={styles.card}>
              <span>#{String(id).padStart(3, "0")}</span>
              <img src={imgUrl} alt={pokemon.name} />
              <h2>{pokemon.name}</h2>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
