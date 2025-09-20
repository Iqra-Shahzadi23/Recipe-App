import React from "react";
import styles from "./fooditem.module.css";
function FoodItem({ food, setFoodId }) {
  return (
    <div className={styles.itemContainer}>
      <img className={styles.itemImage} src={food.strMealThumb} alt="" />
      <div className={styles.itemContant}>
        <p className={styles.itemName}>{food.strMeal}</p>
      </div>

      <div className={styles.btnContainer}>
        <button onClick={() => {console.log(food.idMeal)
          setFoodId(food.idMeal)}
        }
        
        className={styles.btn}>
          View Recipe
        </button>
      </div>
    </div>
  );
}

export default FoodItem;
