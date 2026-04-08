import { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [ingredients, setIngredients] = useState([
    "Chicken breasts",
    "Most of the main spices",
    "Olive oil",
    "Heavy cream",
    "Chicken broth",
    "Parmesan cheese",
    "Spinach",
  ]);
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  function addIngredient() {
    if (!text.trim()) return;

    setIngredients((prev) => [...prev, text.trim()]);
    setText("");
  }

  function generateRecipe() {
    if (ingredients.length === 0) return;

    setLoading(true);

    // Simulate recipe generation
    setTimeout(() => {
      const recipeText = `🍲 Creamy Chicken Spinach Skillet\n\nIngredients:\n${ingredients
        .map((item) => `• ${item}`)
        .join("\n")}\n\nInstructions:\n1. Heat olive oil in a large pan over medium heat.\n2. Season and cook the chicken breasts until golden brown.\n3. Add broth and heavy cream, then stir well.\n4. Mix in spinach and parmesan cheese until creamy.\n5. Let it simmer for 5–7 minutes.\n6. Serve hot and enjoy your homemade dish!`;

      setRecipe(recipeText);
      setLoading(false);
    }, 1000);
  }

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <span className="logo">👨‍🍳</span>
          <h1>Chef Claude</h1>
        </header>

        <div className="input-section">
          <input
            type="text"
            placeholder="e.g. oregano"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addIngredient()}
          />

          <button onClick={addIngredient}>+ Add ingredient</button>
        </div>

        <h2>Ingredients on hand:</h2>

        <ul>
          {ingredients.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <div className="bottom-box">
          <div>
            <p className="ready">Ready for a recipe?</p>
            <p className="sub">
              Generate a recipe from your list of ingredients.
            </p>
          </div>

          <button className="recipe-btn" onClick={generateRecipe}>
            {loading ? "Generating..." : "Get a recipe"}
          </button>
        </div>

        {recipe && (
          <div className="recipe-output" style={{ whiteSpace: "pre-line", marginTop: "20px" }}>
            <h2>Your Recipe</h2>
            <p>{recipe}</p>
          </div>
        )}
      </div>
    </div>
  );
}
