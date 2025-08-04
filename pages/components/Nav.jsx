import React, { useContext } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import { AuthContext } from '../../context/AuthContext';

const Nav = () => {
  const navigate = useNavigate();
  const { isAuthenticated, role, logout } = useContext(AuthContext);

  return (
    <div className="flex justify-between items-center p-4">
      <div>
        <Link to="/" className='pt-2 pb-2 p-3 m-2 bg-green-400 text-white rounded-sm capitalize'>Home</Link>
      </div>

      <div>
        <Link to="/about" className='pt-2 pb-2 p-3 m-2 bg-red-400 text-white rounded-sm capitalize'>About</Link>
        <Link to="/contact" className='pt-2 pb-2 p-3 m-2 bg-red-400 text-white rounded-sm capitalize'>Contact</Link>
        {!isAuthenticated && (
          <>
            <Link to="/register" className='pt-2 pb-2 p-3 m-2 bg-red-400 text-white rounded-sm capitalize'>Register</Link>
            <Link to="/login" className='pt-2 pb-2 p-3 m-2 bg-red-400 text-white rounded-sm capitalize'>Login</Link>
          </>
        )}
        {isAuthenticated && role === 'admin' && (
          <Link to="/admin-dashboard" className='pt-2 pb-2 p-3 m-2 bg-blue-500 text-white rounded-sm capitalize'>Admin Dashboard</Link>
        )}
        {isAuthenticated && role === 'user' && (
          <Link to="/user-dashboard" className='pt-2 pb-2 p-3 m-2 bg-blue-500 text-white rounded-sm capitalize'>User Dashboard</Link>
        )}
        <Link to="/ProductAdd" className='pt-2 pb-2 p-3 m-2 bg-red-400 text-white rounded-sm capitalize'>Product</Link>
        {isAuthenticated && (
          <button onClick={() => { logout(); navigate('/'); }} className='pt-2 pb-2 p-3 m-2 bg-gray-500 text-white rounded-sm capitalize'>Logout</button>
        )}
      </div>
    </div>
  );
};

export default Nav;
