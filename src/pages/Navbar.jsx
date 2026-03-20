import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <NavLink to="/" className="btn btn-light me-2">
          Vissza a főoldalra
        </NavLink>
        <NavLink to="/konyvek-listaja" className="nav-link">
          Könyvek listája
        </NavLink>
        <NavLink to="/uj-konyv" className="nav-link">
          Új könyv
        </NavLink>
        <NavLink to="/borito-modositas" className="nav-link">
          Borító módosítása
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;