import { nanoid } from 'nanoid';
import  { useContext } from 'react'
import { useForm } from 'react-hook-form';
import { recipecontext } from '../context/RecipeContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Create = () => {

  const navigate = useNavigate();

    const {data, setdata} = useContext(recipecontext);
    const {register, handleSubmit, reset} = useForm();

    const SubmitHandler = (recipe) => {
        recipe.id = nanoid();
        const copydata = [...data];
        copydata.push(recipe);
        setdata(copydata);
        localStorage.setItem("recipes", JSON.stringify(copydata));
        toast.success("new recipe created!");
        reset();
        navigate("/recipes");
    }

  return (
    <form onSubmit={handleSubmit(SubmitHandler)}>

       <input
        className= "block border-b outline-0 p-2"
        {...register("image")}
         type="url" 
         placeholder='Enter image url'
          />
          <small className='text-red-400'>This is how the error is shown</small>
      
      <input
        className= "block border-b outline-0 p-2"
        {...register("title")}
         type="text" 
         placeholder='Recipe title'
          />

      <input
        className= "block border-b outline-0 p-2"
        {...register("chef")}
         type="text" 
         placeholder='Chef Name'
          />

        <textarea
        className= "block border-b outline-0 p-2"
        {...register("desc")}
         placeholder='//start from here'>
        </textarea>

         <textarea
        className= "block border-b outline-0 p-2"
        {...register("ingr")}
         type="text" placeholder='//Write ingredients seperated by comma'>
         </textarea>   

          <textarea className='block border-b outline-0 p-2'
          {...register("inst")}
          placeholder='//Write instructions seperated by comma'>
          </textarea>

         <select className='block border-b outline-0 p-2 bg-gray-800'
          {...register("category")}
          >
            <option value="breakfast">Breakfast</option>
            <option value="lunch">Lunch</option>
            <option value="supper">Supper</option>
            <option value="dinner">Dinner</option>
          </select>


          <button className='block mt-5 bg-gray-900 px-4 py-2 rounded-md text-white hover:bg-zink-700'>Save Recipe</button>

    </form>
  )
}

export default Create