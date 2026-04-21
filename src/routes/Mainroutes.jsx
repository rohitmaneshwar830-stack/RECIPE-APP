import React from 'react'
import {Routes, Route} from 'react-router-dom';
import About from '../pages/About'
import Home from '../pages/Home'
import Recipes from '../pages/Recipes'
import Create from '../pages/Create'
import SingleRecipe from '../pages/SingleRecipe';
import PageNotFound from '../pages/PageNotFound';
import Fav from '../pages/Fav';


const Mainroutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipe/details/:id" element={<SingleRecipe />} />
        <Route path="/about" element={<About />} />
        <Route path ="/create" element={<Create />} />
        <Route path="/fav" element={<Fav />} />
        <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default Mainroutes