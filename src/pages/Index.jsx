import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";

const Index = () => {
  return (
    <>
      <header className="d-flex align-items-start">
        <div className="overlay container text-center text-light py-5 rounded-3 mt-3">
          <h1>Könyvtári nyilvántartó rendszer</h1>
          <p>Reszponzív weboldal (Bootstrap + saját CSS)</p>

          <NavLink to="/konyvek-listaja" className="btn btn-light me-2">
            Könyvek listája
          </NavLink>

          <NavLink to="/uj-konyv" className="btn btn-outline-light">
            Új könyv felvétele
          </NavLink>
        </div>
      </header>

      <div className="container cards mt-4">
        <div className="row">

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h4>Lista</h4>
                <p>Könyvek listája a könyvtárban.</p>
                <NavLink to="/konyvek-listaja" className="btn btn-warning">
                  Megnyitás
                </NavLink>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h4>Új könyv</h4>
                <p>Új könyv rögzítése.</p>
                <NavLink to="/uj-konyv" className="btn btn-warning">
                  Megnyitás
                </NavLink>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h4>Borító</h4>
                <p>Könyv borítók módosítása.</p>
                <NavLink to="/borito-modositas" className="btn btn-warning">
                  Megnyitás
                </NavLink>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Index;