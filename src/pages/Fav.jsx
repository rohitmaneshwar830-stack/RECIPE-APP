import React from 'react'
import RecipeCard from '../components/RecipeCard';  

const Fav = () => {

 const favroite = JSON.parse(localStorage.getItem("fav") || []);

  const renderrecipes = favroite.map((recipe) => {
    return <RecipeCard key={recipe.id} recipe={recipe}/>
  });

  return (
    <div className='flex flex-wrap'>{favroite.length > 0 ? renderrecipes :"No favorite found!."}</div>
  )
}

export default Fav