import React from "react";
import FoodItem from "./FoodItem";

function FoodList({ foodData ,setFoodId}) {
  return (
    <div>
      {foodData.map((food) => (
        <FoodItem setFoodId={setFoodId}  key={food.idMeal} food={food} />
      ))}
    </div>
  );
}

export default FoodList;
