import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({user,setUser}) => {

   


  const handleLogOut= ()=>{
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <header style={{
      backgroundColor: '#fff',
      padding: '1rem 2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      {/* Logo */}
      <Link to="/" style={{
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        color: '#333'
      }}>
        NewsApp
      </Link>

      {/* Navigation Links */}
      <nav style={{ display: 'flex', gap: '1.5rem' }}>
        <Link to="/" style={{
          textDecoration: 'none',
          color: '#333',
          ':hover': {
            color: '#4CAF50'
          }
        }}>
          Home
        </Link>
        <Link to="/about" style={{
          textDecoration: 'none',
          color: '#333',
          ':hover': {
            color: '#4CAF50'
          }
        }}>
          About
        </Link>
        {
          !user ?
          <Link to="/login" style={{
          textDecoration: 'none',
          color: '#4CAF50',
          fontWeight: '500'
        }}>
          Login
        </Link>
        :
        <button onClick={handleLogOut} style={{
          textDecoration: 'none',
          color: '#4CAF50',
          fontWeight: '500',
          backgroundColor:"transparent",
          border:"none"
        }}>
          LogOut
        </button>

        }



{user && user.role=='admin' &&
   <Link to="/admin-dashboard" style={{
          textDecoration: 'none',
          color: 'white',
          backgroundColor: '#4CAF50',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          fontWeight: '500'
        }}>
          AdminDashboard
        </Link>
}



        <Link to="/register" style={{
          textDecoration: 'none',
          color: 'white',
          backgroundColor: '#4CAF50',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          fontWeight: '500'
        }}>
          Register
        </Link>
      </nav>
    </header>
  );
};

export default Header;