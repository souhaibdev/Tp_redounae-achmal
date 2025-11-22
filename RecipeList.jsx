import RecipeItem from "./RecipeItem";
import styles from './RecipeList.module.css';

export default function RecipeList({ recipes, onDelete, onEdit, onDuplicate }) {
  return (
    <div className={styles.grid}>
      {recipes.map((recipe) => (
        <RecipeItem
          key={recipe.id}
          recipe={recipe}
          onDelete={onDelete}
          onEdit={onEdit}
          onDuplicate={onDuplicate}
        />
      ))}
    </div>
  );
}