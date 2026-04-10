import React from 'react'
import {Routes, Route} from 'react-router-dom';
import About from '../pages/About'
import Home from '../pages/Home'
import Recipes from '../pages/Recipes'
import Create from '../pages/Create'
import SingleRecipe from '../pages/SingleRecipe';


const Mainroutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipe/details/:id" element={<SingleRecipe />} />
        <Route path="/about" element={<About />} />
        <Route path ="/create" element={<Create />} />
    </Routes>
  )
}

export default Mainroutes