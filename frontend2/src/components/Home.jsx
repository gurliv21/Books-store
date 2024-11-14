import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
function Home() {
  const [books, setBooks] = useState([]);
  useEffect(() =>{
    const fetchBook = async() =>{
      try{
        const response = await fetch('http://localhost:3000/books');
        if(response.ok){
          const data = await response.json();
          setBooks(data);
        }else{
          console.error('Failed to fetch books', response.statusText);
        }

      }
      catch(error){
        console.error('Error fetching books',error )

      }
    };
    fetchBook();


},[]);
  return (
    <div>
        <div>
      <header className='flex  justify-between m-12 p-2'>
      <h1 className='font-serif font-bold '>BOOK STORE<span className='m-2 text-blue-950 '><i className="fa-solid fa-book"></i></span></h1>
      <Link to="/add-book">
      <button className='text-2xl '><i className="fa-solid fa-square-plus"></i></button>
      </Link>
      
      </header>
      <div className='flex flex-col justify-center items-center'>
        <h1 className="text-2xl font-semibold">Current BOOKS<span className='mx-2'><i className="fa-solid fa-plane"></i></span></h1>
        {books.length>0 ? (
          <ul className='mt-4 space -y-4'>
            <div className='grid sm:grid-cols-3  md:grid-col-4 lg:grid-5 gap-5'>
            {books.map((book)=>(
              <li key={book._id} className ='border-b-2 border-gray-200 py-2 p-6'>
              <div className='bg-blue-950 rounded-md border-black  border-2 shadow-lg shadow-gray-700 text-white p-8  text-center transition-transform duration-300 hover:scale-105 '>
              <h2 className="text-xl font-bold">{book.name}</h2>
              <img src={book.image} alt={book.name} className="w-40 h-60 flex object-cover mt-2 mx-auto" />
                <p className='m-2'>Price: ${book.prices}</p>
                <p>{book.details}</p>
                </div>
                
                </li>
            ))}</div>
          </ul>
        ):(
          <p className='mt-2'>
            No Books found 😔 <Link to="/add-book"><span className="text-blue-500 cursor-pointer">Add Books to collection</span></Link>
          </p>

        )}
      </div>
      
      
    </div>
      
    </div>
  )
}

export default Home
