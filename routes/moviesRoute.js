import express from "express";
import moviesService from "../services/moviesService.js"
import MovieModel from "../models/movieModel.js";

const router=express.Router();



// Get All
router.get('/', async (req, res) => {
    try {
        if (req.query.age) {
            req.query.age = parseInt(req.query.age);
        }

        const movies = await moviesService.getAllMovies(req.query);
        res.send(movies);
    } catch (error) {
        res.status(500).send(error.message);
    }
});


// Get By ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const movie = await moviesService.getPersonByID(id);
        res.send(movie);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Add a new Movie
router.post("/", async (req, res) => {
    try {
        const data = req.body;
        const newMovie = await MovieModel.create(data);
        res.json(newMovie);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update a Movie
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const movieObj = req.body;
        const updatedMovie = await moviesService.updateMovie(id, movieObj);
        res.send(updatedMovie);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// Delete a Movie
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await moviesService.deleteMovie(id);
        res.send('Movie Deleted');
    } catch (error) {
        res.status(500).send(error.message);
    }
});

export default router;