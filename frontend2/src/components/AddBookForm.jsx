import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function AddBookForm() {
  const [formData, setFormData] = useState({ name: '', prices: '', image: '', details: '' });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
    try {
      const response = await fetch('http://localhost:3000/books/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate('/'); // Redirect to Home after successful addition
      } else {
        console.error('Failed to add book:', response.statusText);
      }
    } catch (error) {
      console.error('Error adding book:', error);
    }
  };

  return (
    <div>
      <header className='flex justify-between m-12 p-2'>
        <h1 className='font-serif font-bold'>
          BOOK STORE <span className='m-2 text-blue-950'><i className="fa-solid fa-book"></i></span>
        </h1>
        <Link to="/">
          <button className='text-lg'>
            <i className="fa-solid fa-arrow-left"></i> Back to Home
          </button>
        </Link>
      </header>

      <h1 className='text-center text-3xl font-bold text-blue-950'>Add a New Book</h1>

      <form onSubmit={handleSubmit} className='flex flex-col items-center space-y-4 mt-6'>
        <div className='flex flex-col'>
          <input
            type='text'
            name='name'
            placeholder='Book Name'
            value={formData.name}
            onChange={handleInputChange}
            required
            className='p-2 mb-4 bg-transparent border-b-2 border-blue-950 focus:outline-none'
          />
          <input
            type='number'
            name='prices'
            placeholder='Prices'
            value={formData.prices}
            onChange={handleInputChange}
            required
            className='p-2 mb-4 bg-transparent border-b-2 border-blue-950 focus:outline-none'
          />
          <input
            type='url'
            name='image'
            placeholder='Image URL'
            value={formData.image}
            onChange={handleInputChange}
            required
            className='p-2 mb-4 bg-transparent border-b-2 border-blue-950 focus:outline-none'
          />
          <textarea
            name='details'
            placeholder='Details'
            value={formData.details}
            onChange={handleInputChange}
            required
            className='p-2 mb-4 bg-transparent border-b-2 border-blue-950 focus:outline-none'
          ></textarea>

          <button type='submit' className='py-2 px-4 bg-blue-950 text-white font-bold rounded hover:bg-blue-900'>
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddBookForm;
