import { useState, useEffect } from "react";
import styles from './RecipeForm.module.css';

const data = [
  {
    id: 1,
    name: "Salade Méditerranéenne",
    category: "Entrée",
    ingredients: ["Tomates", "Concombres", "Olives noires", "Feta", "Huile d'olive", "Origan"],
    difficulty: 2,
    description: "Une salade fraîche et légère inspirée des saveurs méditerranéennes.",
    image: "salademediterraneene.png"
  },
  {
    id: 2,
    name: "Poulet au Citron",
    category: "Plat",
    ingredients: ["Poulet", "Citron", "Ail", "Persil", "Beurre", "Sel et poivre"],
    difficulty: 3,
    description: "Un plat savoureux et parfumé au citron pour un repas équilibré.",
    image: "pouletaulcitron.png"
  },
  {
    id: 3,
    name: "Tiramisu Classique",
    category: "Dessert",
    ingredients: ["Biscuits boudoirs", "Mascarpone", "Café", "Cacao en poudre", "Oeufs", "Sucre"],
    difficulty: 4,
    description: "Le fameux tiramisu italien, onctueux et irrésistible.",
    image: "tiramusclassique.png"
  },
  {
    id: 4,
    name: "Smoothie Fraise Banane",
    category: "Boisson",
    ingredients: ["Fraises", "Banane", "Lait", "Miel"],
    difficulty: 1,
    description: "Un smoothie doux et fruité parfait pour commencer la journée.",
    image: "smoothiefraisebanane.png"
  },
  {
    id: 5,
    name: "Pizza Maison",
    category: "Plat",
    ingredients: ["Pâte à pizza", "Sauce tomate", "Mozzarella", "Basilic", "Champignons", "Olives"],
    difficulty: 3,
    description: "La pizza parfaite pour une soirée en famille.",
    image: "pizzamaison.png"
  },
  {
    id: 6,
    name: "Crêpes Sucrées",
    category: "Dessert",
    ingredients: ["Farine", "Lait", "Oeufs", "Sucre", "Beurre"],
    difficulty: 1,
    description: "Des crêpes légères et parfaites avec du miel ou du Nutella.",
    image: "crepessucrées.png"
  }
];

export default function RecipeForm({ onSubmit, editingRecipe, onClose }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Plat");
  const [ingredients, setIngredients] = useState([""]);
  const [difficulty, setDifficulty] = useState(2);
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (editingRecipe) {
      setName(editingRecipe.name);
      setCategory(editingRecipe.category);
      setIngredients(editingRecipe.ingredients);
      setDifficulty(editingRecipe.difficulty);
      setDescription(editingRecipe.description);
      setImage(editingRecipe.image);
    }
  }, [editingRecipe]);

  const handleSelectRecipe = (id) => {
    const selected = data.find((r) => r.id === Number(id));
    if (selected) {
      setName(selected.name);
      setCategory(selected.category);
      setIngredients([...selected.ingredients]);
      setDifficulty(selected.difficulty);
      setDescription(selected.description);
      setImage(selected.image);
    }
  };

  const handleIngredientChange = (value, index) => {
    const list = [...ingredients];
    list[index] = value;
    setIngredients(list);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  const removeIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleImageSelect = (value) => {
    setImage(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, category, ingredients, difficulty, description, image });
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.header}>
          <h2 className={styles.title}>Nouvelle recette</h2>
          <button type="button" className={styles.close} onClick={onClose}>Fermer</button>
        </div>

        <label className={styles.label}>Utiliser une recette existante :</label>
        <select className={styles.select} onChange={(e) => handleSelectRecipe(e.target.value)}>
          <option value="">-- Sélectionner --</option>
          {data.map((recipe) => (
            <option key={recipe.id} value={recipe.id}>{recipe.name}</option>
          ))}
        </select>

        <label className={styles.label}>Nom :</label>
        <input className={styles.input} value={name} onChange={(e) => setName(e.target.value)} required />

        <label className={styles.label}>Catégorie :</label>
        <select className={styles.select} value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Entrée</option>
          <option>Plat</option>
          <option>Dessert</option>
          <option>Boisson</option>
        </select>

        <label className={styles.label}>Ingrédients :</label>
        {ingredients.map((ing, index) => (
          <div key={index} className={styles.ingredientRow}>
            <input className={styles.input} value={ing} onChange={(e) => handleIngredientChange(e.target.value, index)} />
            <button type="button" className={styles.removeButton} onClick={() => removeIngredient(index)}>Suppr</button>
          </div>
        ))}
        <button type="button" className={styles.addButton} onClick={addIngredient}>+ Ajouter ingrédient</button>

        <label className={styles.label}>Difficulté : {difficulty}</label>
        <input type="range" min="1" max="5" value={difficulty} onChange={(e) => setDifficulty(Number(e.target.value))} className={styles.slider} />

        <label className={styles.label}>Description :</label>
        <textarea className={styles.textarea} value={description} onChange={(e) => setDescription(e.target.value)} />

        <label className={styles.label}>Image :</label>
        <select className={styles.select} value={image} onChange={(e) => handleImageSelect(e.target.value)}>
          <option value="">-- Choisir une image --</option>
          {data.map((r) => (
            <option key={r.id} value={r.image}>{r.name}</option>
          ))}
        </select>

        {image && <img src={`/images/${image}`} alt="Preview" className={styles.preview} />}

        <div className={styles.actions}>
          <button type="submit" className={styles.saveButton}>Enregistrer</button>
          <button type="button" className={styles.cancelButton} onClick={onClose}>Annuler</button>
        </div>
      </form>
    </div>
  );
}