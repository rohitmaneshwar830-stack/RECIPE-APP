import React from 'react'
import { useContext } from 'react'
import { recipecontext } from '../context/RecipeContext';

const Recipes = () => {

  const {data} = useContext(recipecontext);

  const renderrecipes = data.map((recipe) => {
    return (
      <div key={recipe.id}>
        <h1>{recipe.title}</h1>
      </div>
    );
  });

  return (
    <div>{renderrecipes}</div>
  )
}

export default Recipes