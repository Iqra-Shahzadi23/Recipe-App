import { useState } from "react";
import Search from "./Components/Search";
import FoodList from "./Components/FoodList";
import Nav from "./Components/Nav";
import "./App.css";
import Containar from "./Components/Containar";
import InnerContainar from "./Components/InnerContainar";
import FoodDetails from "./Components/FoodDetails";
function App() {
  const [foodData, setFoodData] = useState([]);
  const [foodId,setFoodId]=useState("53014")//it is used by food details and food list components

  return (
    <div className="App">
      <Nav />
      <Search foodData={foodData} setFoodData={setFoodData} />
      <Containar>
        <InnerContainar>
          <FoodList setFoodId={setFoodId} foodData={foodData} />
        </InnerContainar>
        <InnerContainar>
          <FoodDetails  foodId={foodId}/>
        </InnerContainar>
      </Containar>
    </div>
  );
}

export default App;
