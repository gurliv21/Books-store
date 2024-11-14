import express from 'express';
import multer from 'multer';
import Book from '../models/product.models.js';
const router = express.Router();

router.post('/add', async(req, res)=>{
    try{
        const newBook = new Book(req.body);
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  
});

router.delete('/delete/:id' , async(req, res)=>{
       try{
         const { id } = req.params;
         await Book.findByIdAndDelete(id);
       
       res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
})

router.put('/update/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true });
      res.json(updatedBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });
  
  // Get all Books
  router.get('/', async (req, res) => {
    try {
      const books = await Book.find();
      res.json(books);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

export default router;