import styles from './RecipeItem.module.css';

export default function RecipeItem({ recipe, onEdit, onDuplicate, onDelete }) {
  const renderDifficulty = (level) => "🔥".repeat(level);

  return (
    <div className={styles.card}>
      {recipe.image && (
        <img src={recipe.image} alt={recipe.name} className={styles.image} />
      )}

      <h2 className={styles.title}>{recipe.name}</h2>
      <p className={styles.meta}>{recipe.category}</p>
      <p className={styles.description}>{recipe.description}</p>

      <h3 className={styles.subtitle}>Ingrédients :</h3>
      <ul className={styles.list}>
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <p className={styles.difficulty}>
        Difficulté : {renderDifficulty(recipe.difficulty)}
      </p>

      <p className={styles.created}>
        Créée : {new Date(recipe.createdAt || Date.now()).toLocaleString()}
      </p>

      <div className={styles.actions}>
        <button className={styles.edit} onClick={() => onEdit(recipe)}>Modifier</button>
        <button className={styles.duplicate} onClick={() => onDuplicate(recipe)}>Dupliquer</button>
        <button className={styles.delete} onClick={() => onDelete(recipe.id)}>Supprimer</button>
      </div>
    </div>
  );
}