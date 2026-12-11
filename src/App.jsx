import { useState, useEffect } from "react";
import "./App.css";
import Home from "./components/Home";
import Destination from "./components/Destination";
import Crew from "./components/Crew";
import data from "./data.json";
import Nav from "./components/Nav";
import Technology from "./components/Technology";

function App() {
  const destinations = data.destinations;
  const crew = data.crew;
  const technology = data.technology;
  const [page, setPage] = useState("home");

  return (
    <div>
      {page === "home" && <Home page={page} setPage={setPage} />}
      {page === "destination" && (
        <Destination
          destinations={destinations}
          page={page}
          setPage={setPage}
        />
      )}
      {page === "crew" && <Crew crew={crew} page={page} setPage={setPage} />}
      {page === "technology" && (
        <Technology technology={technology} page={page} setPage={setPage} />
      )}
    </div>
  );
}

export default App;
