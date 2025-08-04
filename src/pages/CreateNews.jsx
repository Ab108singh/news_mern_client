import axios from 'axios';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CreateNews = () => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();


    axios.post("https://news-mern-server.onrender.com/news/add",formData)
    .then((res)=>console.log(res))
    .catch((err)=>console.log(err))

  
    // setFormData({
    //   title: '',
    //   content: '',
    //   image: ''
    // });
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{ color: '#333' }}>Create News Article</h1>
        <Link 
          to="/admin-dashboard" 
          style={{
            color: '#4CAF50',
            textDecoration: 'none',
            fontWeight: '500'
          }}
        >
          ← Back to Dashboard
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: '500',
            color: '#555'
          }}>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
            placeholder="Enter news title"
          />
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: '500',
            color: '#555'
          }}>Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="6"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem',
              resize: 'vertical'
            }}
            placeholder="Write news content here..."
          />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{
            display: 'block',
            marginBottom: '0.5rem',
            fontWeight: '500',
            color: '#555'
          }}>Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.imageUrl}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
            placeholder="Paste image link (e.g., https://example.com/image.jpg)"
          />
        </div>

        {formData.image && (
          <div style={{ marginBottom: '2rem' }}>
            <p style={{ marginBottom: '0.5rem', color: '#555' }}>Image Preview:</p>
            <img 
              src={formData.image} 
              alt="Preview" 
              style={{
                maxWidth: '100%',
                maxHeight: '300px',
                borderRadius: '4px',
                border: '1px solid #eee'
              }} 
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Publish News
        </button>
      </form>
    </div>
  );
};

export default CreateNews;