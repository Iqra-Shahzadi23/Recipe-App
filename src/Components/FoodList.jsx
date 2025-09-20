import React from "react";
import FoodItem from "./FoodItem";

function FoodList({ foodData, setFoodId }) {
  return (
    <div>
      {foodData && foodData.length > 0 ? (
        foodData.map((food) => (
          <FoodItem setFoodId={setFoodId} key={food.idMeal} food={food} />
        ))
      ) : (
        <p>❌ No recipes found. Try searching something else!</p>
      )}
    </div>
  );
}

export default FoodList;
