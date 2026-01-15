import React, { Suspense, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  NavLink,
} from "react-router-dom"; // Mengimpor BrowserRouter, Route, dan NavLink dari react-router-dom
import Loader from "./components/Loader"; 
import ProtectedRoute from "./components/ProtectedRoute";
import Logout from "./components/Logout";


const Home = React.lazy(() => import("./components/Home"));
const FakultasList = React.lazy(() => import("./components/Fakultas/List"));
const FakultasCreate = React.lazy(() => import("./components/Fakultas/Create"));
const FakultasEdit = React.lazy(() => import("./components/Fakultas/edit"));
const ProdiList = React.lazy(() => import("./components/Prodi/List"));
const ProdiCreate = React.lazy(() => import("./components/Prodi/Create"));
const ProdiEdit = React.lazy(() => import("./components/Prodi/edit"));
const Login = React.lazy(() => import("./components/Login"));

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("authToken"));
  console.log("Auth Token:", token);
  return (
    <Router>
      {/* navbar */}
      <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            React CRUD
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse d-flex justify-content-between" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link active" aria-current="page" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/fakultas">
                  Fakultas
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/prodi">
                  Prodi
                </NavLink>
              </li>
            </ul>
            <ul>
            <li>
                {!token ? (
                  <NavLink className="btn btn-primary" to="/login">
                  Login
                  </NavLink>
                ) : ( // tampilkan logout jika token ada
                  <NavLink className=" btn btn-secondary" to="/logout">
                  Logout
                  </NavLink>
                )}
              </li>
              </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid">
        <Suspense fallback={<div>Loading.....</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/fakultas" element={<FakultasList />} />
            <Route path="/fakultas/create" element={<FakultasCreate />} />
            <Route path="/fakultas/edit/:id" element={<FakultasEdit />} />
            <Route path="/prodi" element={<ProdiList />} />
            <Route path="/prodi/create" element={<ProdiCreate />} />
            <Route path="/prodi/edit/:id" element={<ProdiEdit />} />
            <Route path="/login" element={<Login setToken={setToken} />} />
            <Route path="/logout" element={<Logout setToken={setToken} />} />
            <Route path="/fakultas" element={<ProtectedRoute><FakultasList /></ProtectedRoute>} />
          </Routes>
        </Suspense>

        <div>&copy; 2024 Mahasiswa</div>
      </div>
    </Router>
  );
};

export default App;