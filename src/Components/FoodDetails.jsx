import React, { useEffect, useState } from "react";
import styles from './foodDetails.module.css'
import ItemList from "./ItemList";


function FoodDetails({ foodId }) {
  const [food, setFood] = useState({});
  const URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${foodId}`;
  useEffect(() => {
    async function fetchDetails() {
      const res = await fetch(`${URL}`);
      const data = await res.json();
      console.log(data);
      if (data.meals && data.meals.length > 0) {
        setFood(data.meals[0]); // ✅ only store the meal object
      }
    }
    fetchDetails();
  }, [foodId]);
  //getting ingredients from api
   function getIngredients(meal) {
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== "") {
        ingredients.push(`${ingredient} - ${measure} `);
      }
    }
    return ingredients;
  }
  return (
    <div>
        <div className={styles.recipeCard}>
          
      <h3 className={styles.recipeName}>{food.strMeal}</h3>
             
      <img className={styles.recipeImg} src={food.strMealThumb} />
        <div className={styles.recipeDetails}>
           <span>🍽Food Category  {food.strCategory}</span>
     <span>
    🚀Dish belongs to  {food.strArea} 
  
     </span>
     
      
        </div>
    <div className={styles.recipeInstructions}>
       <span>
        <h3>🥕 Ingredients</h3>
        <ItemList food={food} getIngredients={getIngredients}/>
      </span>
       
    </div>
    <h3>🥂Instructions</h3>
    <div className={styles.Ins}><span>
      
        
        <p className={styles.text}>{food.strInstructions}</p>
      
     </span></div>
    
     </div>
    </div>
  );
}

export default FoodDetails;
