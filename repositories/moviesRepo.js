import Movie from '../models/movieModel.js'

//Get Al All Persons
const getAllMovies=()=>{
    return Movie.find()
}

//Get by ID
const getMovieById=(id)=>{
    return Movie.findById(id)
}
//Create
const addMovie=(obj)=>{
    //Op
    return Movie.create(obj)
}
//Update
const updateMovie=(id,obj)=>{
    return Movie.findByIdAndUpdate(id,obj);
}
//Delete
const deleteMovie=(id)=>{
    return Movie.findByIdAndDelete(id);
}
export default {getAllMovies,getMovieById,addMovie,updateMovie,deleteMovie}


