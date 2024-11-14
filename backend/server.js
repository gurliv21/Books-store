import express from 'express';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import bookRoutes from './routes/books.js';
dotenv.config();
const app =express();
app.use(cors());
app.use(express.json());
app.use('/books', bookRoutes);
const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> {
    connectDB();
    console.log(" server started at http://localhost:3000")
});
