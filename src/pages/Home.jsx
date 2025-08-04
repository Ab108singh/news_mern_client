import axios from 'axios';
import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';

const Home = ({user}) => {

const[newsData,setNewsData] =useState([]);

useEffect(()=>{
  axios.get('https://news-mern-server.onrender.com/news')
.then((res)=>{
  console.log(res.data)
  setNewsData(res.data)})
  .catch((err)=>console.log(err))

},[])
 




 

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>

    {
        user && (  <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>{`Welcome back, ${user.name}!`}</h1>)
    }
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        marginBottom: '30px',
        fontSize: '2.5rem'
      }}>Latest News</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '30px'
      }}>
        {newsData.map(news => (
          <div key={news.id} style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease',
            ':hover': {
              transform: 'translateY(-5px)'
            }
          }}>
            <img 
              src={news.image} 
              alt={news.title} 
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover'
              }}
            />
            <div style={{
              padding: '20px'
            }}>
              <h2 style={{
                marginTop: '0',
                marginBottom: '10px',
                fontSize: '1.3rem',
                color: '#222'
              }}>{news.title}</h2>
              <p style={{
                color: '#666',
                fontSize: '0.9rem',
                marginBottom: '15px'
              }}>{news.date}</p>
              <p style={{
                color: '#444',
                lineHeight: '1.5'
              }}>{news.content}</p>
              <button style={{
                backgroundColor: '#0066cc',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                marginTop: '15px',
                fontSize: '0.9rem',
                ':hover': {
                  backgroundColor: '#0052a3'
                }
              }}>
                Read More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;