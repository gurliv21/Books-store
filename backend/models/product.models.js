import mongoose from 'mongoose';
const bookSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    prices:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    details:{
        type:String,
        required:true

    },
    images:{
        hi:String
},{
    timestamps:true
});

const Book = mongoose.model('Book',  bookSchema);
export default Book;
