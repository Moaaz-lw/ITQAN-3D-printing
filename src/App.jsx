import React from 'react';
import './App.css';
import Nav from './Componants/Nav';
import Products from './Componants/Products';
import Contacts from './Componants/Contacts';
function App() {
  return (
    <>
      <Nav />
      
      <div className="text-center" style={{ padding: '235px 20px', background: 'transparent' }}>
          <h1 style={{ color: '#1a237e', fontWeight: 'bold', fontSize: '3.5rem', margin: 0 }}>ITQAN</h1>
          <div style={{ width: '120px', height: '3px', backgroundColor: '#1a237e', margin: '15px auto' }}></div>
          <h3 style={{ color: '#555', marginTop: '10px', fontSize: '1.2rem', letterSpacing: '1px' }}>For 3D Printing</h3>
      </div>

      <Products />

      <Contacts/>
    </>
  );
}

export default App;