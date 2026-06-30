import React from 'react';

function Nav() {
  return (
    <div  className=" barv navbar navbar-expand-lg shadow-sm fixed-top" style={{ height: 'auto' }}>
      <div className="container-fluid barv">
        <a className="title_nav" href="#"><img className="img_logo" src="itqan_logo.png" alt="" /></a>
        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar" aria-labelledby="offcanvasNavbarLabel">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="offcanvasNavbarLabel">Offcanvas</h5>
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          
          <div className="offcanvas-body">
            <ul className="navbar-nav flex-grow-1 pe-3">
              <li className="nav-item">
                <a className="navbtn" href="#">Key Chain</a>
              </li>
              <li className="nav-item">
                <a className="navbtn" href="#">Spare Parts</a>
              </li>
              <li className="nav-item">
                <a className="navbtn" href="#">Toys</a>
              </li>
              <li className="nav-item">
                <a className="navbtn" href="#">Art</a>
              </li>
              <li className="nav-item dropdown">
                <a className="ax dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Special Order
                </a>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">Order with Whats app</a></li>
                  <li><a className="dropdown-item" href="#">Order with Facbook</a></li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </li>
            </ul>
            
            <form className="d-flex mt-3 mt-lg-0" role="search">
              <input className="searchh me-2" type="search" placeholder="Search" aria-label="Search" />
              <button className=" button_search btn-outline-success" type="submit">Done</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nav;