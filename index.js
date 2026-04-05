import express from 'express';
import cors from 'cors';
import db from './configs/db.js';
import moviesRoute from './routes/moviesRoute.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// 🔹 route ראשי
app.get("/", (req, res) => {
    res.send("server is working");
});

// 🔹 routes
app.use('/movies', moviesRoute);

// 🔹 חיבור DB לפני listen (יותר נכון)
db();

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});