import moviesRepo from '../repositories/moviesRepo.js';


//Get all Movies
export const getAllMovies = () => {
    return moviesRepo.getAllMovies();
}

//get by movie id
const getMovieByID=(id)=>{
    return    moviesRepo.getMovieById(id)
}

//add movie
const addMovie=(obj)=>{
    return moviesRepo.addMovie(obj);
}
//update
const updateMovie=(id,obj)=>
{
    return moviesRepo.updateMovie(id,obj);
}
const deleteMovie = (id) => {
    return moviesRepo.deleteMovie(id);
};
export default {getAllMovies,getMovieByID,addMovie,updateMovie,deleteMovie}