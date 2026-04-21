import React, { createContext, useEffect } from 'react'
import {useState} from 'react'
import { set } from 'react-hook-form';

export const recipecontext = createContext(null);

const RecipeContext = (props) => {

    const [data, setdata] = useState([]);

    useEffect(() => {
      setdata(JSON.parse(localStorage.getItem("recipes")) || []);
    }, []);

  return (
    <recipecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recipecontext.Provider>
  )
}

export default RecipeContext

// {
//       "id": 1,
//       title: "Classic Margherita Pizza",
//       ingredients: [
//         "Pizza dough",
//         "Tomato sauce",
//         "Fresh mozzarella cheese",
//         "Fresh basil leaves",
//         "Olive oil",
//         "Salt and pepper to taste"
//       ],
      
//       instructions: [
//         "Preheat the oven to 475°F (245°C).",
//         "Roll out the pizza dough and spread tomato sauce evenly.",
//         "Top with slices of fresh mozzarella and fresh basil leaves.",
//         "Drizzle with olive oil and season with salt and pepper.",
//         "Bake in the preheated oven for 12-15 minutes or until the crust is golden brown.",
//         "Slice and serve hot."
//       ],

      
//       image: "https://cdn.dummyjson.com/recipe-images/1.webp",
//       chef: "Ram Bhau",
//       category:  "dinner",
//       desc: "A classic Margherita pizza with a thin crust, topped with tomato sauce, fresh mozzarella cheese, and basil leaves. Perfect for a quick and delicious meal."
      
//     }