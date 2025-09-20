import React, { useEffect, useState } from "react";
import styles from './search.module.css'

const URL = "https://themealdb.com/api/json/v1/1/search.php?s=pasta";
function Search({ foodData, setFoodData }) {
  const [qurey, setQuery] = useState("pizza");
  useEffect(() => {
    async function fetchFood() {
      const res = await fetch(
        `https://themealdb.com/api/json/v1/1/search.php?s=${qurey}`
      );
     const data = await res.json();
      console.log(data.meals);
      setFoodData(data.meals)
    }
    fetchFood();
  }, [qurey]);
  return (
    <div className={styles.searchContainer}>
      <input
      className={styles.input}
        type="text"
        onChange={(e) => setQuery(e.target.value)}
        value={qurey}
      />
    </div>
  );
}

export default Search;
