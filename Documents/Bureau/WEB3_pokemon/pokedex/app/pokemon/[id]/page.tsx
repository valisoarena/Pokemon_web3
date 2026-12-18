import Link from "next/link";
import styles from "../../page.module.css";

type Props = {
  params: Promise<{ id: string }>;
};

type PokemonDetail = {
  id: number;
  name: string;
  height: number; // en décimètres
  weight: number; // en hectogrammes
  types: { type: { name: string } }[];
  abilities: { ability: { name: string }; is_hidden: boolean }[];
};

export default async function PokemonPage({ params }: Props) {
  const { id } = await params;
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const pokemon: PokemonDetail = await response.json();
  const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  return (
    <main className={styles.page}>
      <Link href="/" className={styles.backLink}>← Retour</Link>

      <div className={styles.detailCard}>
        <span className={styles.detailId}>#{String(pokemon.id).padStart(3, "0")}</span>
        <h1 className={styles.detailName}>{pokemon.name}</h1>
        <img src={imgUrl} alt={pokemon.name} className={styles.detailImage} />

        <div className={styles.types}>
          {pokemon.types.map((t) => (
            <span key={t.type.name} className={styles.typeBadge}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div className={styles.stats}>
          <div>
            <strong>Taille</strong>
            <span>{pokemon.height / 10} m</span>
          </div>
          <div>
            <strong>Poids</strong>
            <span>{pokemon.weight / 10} kg</span>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Pouvoirs</h2>
          <div className={styles.abilities}>
            {pokemon.abilities.map((a) => (
              <span key={a.ability.name} className={styles.abilityBadge}>
                {a.ability.name.replace("-", " ")}
                {a.is_hidden ? " (caché)" : ""}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}