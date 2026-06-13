import { useState } from "preact/hooks";
import Home from "./page/Home.jsx";
import { Route, Router, Routes } from "react-router-dom";
import Favorites from "./page/Favorites.jsx";
import NavBar from "./component/NavBar.jsx";
import { MovieProvider } from "./context/MovieContext";
import "./css/App.css";
function App() {
  const [count, setCount] = useState(0);
  const movieNumber = 2;

  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/favorites" element={<Favorites />}></Route>
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;
