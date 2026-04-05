import mongoose from "mongoose";

const movieSchema = mongoose.Schema({
    name:{type:String,required:true},
    director: {type:String,required:true},
    premieredYear: {type:Number,required:true},
},
    {versionKey:false});

const Movie = mongoose.model('movie', movieSchema, 'movies');

export default Movie;