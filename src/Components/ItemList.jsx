import React from "react";
import styles from './foodDetails.module.css'
function ItemList({food,getIngredients}) {
  return (
    <div className= {styles.Ingredient}>
      <ul className={styles.text}>
        {getIngredients(food).map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;
