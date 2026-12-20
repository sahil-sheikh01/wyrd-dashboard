import { useState } from "react";
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import { Route, Routes } from "react-router-dom";
import Works from "./pages/Works";

const App = () => {

  const [darkMode, setDarkMode] = useState(false);
  const [sidebar, setSidebar] = useState(false);

  return (
    <div className="w-full h-dvh flex flex-col">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        sidebar={sidebar}
        setSidebar={setSidebar}
      />
      <Routes>
        <Route path="/" element={<Home darkMode={darkMode} sidebar={sidebar} />} />
        <Route path="/works" element={<Works />} />
      </Routes>
    </div>
  )
}

export default App