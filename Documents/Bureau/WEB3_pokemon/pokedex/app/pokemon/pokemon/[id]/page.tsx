import Link from "next/link";
import styles from "../../page.module.css";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PokemonPage({ params }: Props) {
  const { id } = await params;
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const pokemon: { id: number; name: string } = await response.json();

  const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  return (
    <main className={styles.page}>
      <Link href="/">← Retour</Link>

      <div className={styles.card}>
        <span>#{String(pokemon.id).padStart(3, "0")}</span>
        <h1>{pokemon.name}</h1>
        <img src={imgUrl} alt={pokemon.name} />
      </div>
    </main>
  );
}