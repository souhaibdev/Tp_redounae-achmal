import styles from './RecipeFilter.module.css';

export default function RecipeFilter({ search, setSearch, cat, setCat, onCreate }) {
  return (
    <div className={styles.filterContainer}>
      <input
        className={styles.input}
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className={styles.select}
        value={cat}
        onChange={(e) => setCat(e.target.value)}
      >
        <option value="">Toutes catégories</option>
        <option value="Entrée">Entrée</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>

      <button className={styles.createButton} onClick={onCreate}>
        + Créer une nouvelle recette
      </button>
    </div>
  );
}