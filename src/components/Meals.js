import axios from "axios";
import { useEffect,useState } from "react";
import { Link } from "react-router-dom";

function Meals(){

  const [meals,setMeals]=useState([]);

  const [letter,setLetter]=useState('');
  const [category,setCategory]=useState('');
  const [area,setArea]=useState('');

  useEffect(()=>{
    getMeals();
  },[]);

  const getMeals=async()=>{
    const res=await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );

    setMeals(res.data.meals);
  }

  const searchLetter=async()=>{
    const res=await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );

    setMeals(res.data.meals);
  }

  const searchCategory=async()=>{
    const res=await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );

    setMeals(res.data.meals);
  }

  const searchArea=async()=>{
    const res=await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );

    setMeals(res.data.meals);
  }

  return(
    <div>

      <div className="search-box">

        <h1>Meal Collection</h1>

        <div className="search-row">

          <div className="search-item">
            <input
            type="text"
            placeholder="First Letter"
            value={letter}
            onChange={(e)=>setLetter(e.target.value)}
            />

            <button onClick={searchLetter}>
              Letter
            </button>
          </div>

          <div className="search-item">
            <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e)=>setCategory(e.target.value)}
            />

            <button onClick={searchCategory}>
              Category
            </button>
          </div>

          <div className="search-item">
            <input
            type="text"
            placeholder="Area"
            value={area}
            onChange={(e)=>setArea(e.target.value)}
            />

            <button onClick={searchArea}>
              Area
            </button>
          </div>

        </div>

      </div>

      <div className="meal-container">

        {meals &&
          meals.map((m)=>(
            <div className="meal-card" key={m.idMeal}>

              <Link to={`/meal/${m.idMeal}`}>
                <img
                src={m.strMealThumb}
                alt={m.strMeal}
                />
              </Link>

              <Link to={`/meal/${m.idMeal}`}>
                <h3>{m.strMeal}</h3>
              </Link>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default Meals;