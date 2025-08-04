import axios from 'axios';
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {

    

    const[newsData,setNewsData] =useState([]);
    
    useEffect(()=>{
      axios.get('https://news-mern-server.onrender.com/news')
    .then((res)=>{
      console.log(res.data)
      setNewsData(res.data)})
      .catch((err)=>console.log(err))
    
    },[])
     

  const handleDelete = (newsId) => {
   
    axios.delete(`https://news-mern-server.onrender.com/news/delete?id=${newsId}`)
    .then((res)=>{
        setNewsData(newsData.filter((ele)=>ele._id!==newsId));
    })


  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ color: '#333' }}>Admin Dashboard</h1>
        <Link 
          to="/create-news" 
          style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '500'
          }}
        >
          Create News
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {newsData.map(news => (
          <div key={news.id} style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '1.5rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <h3 style={{ marginTop: '0', color: '#222' }}>{news.title}</h3>
            <p style={{ color: '#666', marginBottom: '0.5rem' }}>{news.content.slice(0,20)+"...."}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>{news.category}</span>
              <span style={{ fontSize: '0.8rem', color: '#888' }}>{news.date}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <Link 
                to={`/edit-news/${news._id}`}
                style={{
                  flex: 1,
                  textAlign: 'center',
                  backgroundColor: '#2196F3',
                  color: 'white',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  fontSize: '0.9rem'
                }}
              >
                Update
              </Link>
              <button
                onClick={() => handleDelete(news._id)}
                style={{
                  flex: 1,
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.9rem'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;