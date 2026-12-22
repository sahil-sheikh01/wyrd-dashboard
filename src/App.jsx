import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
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
        <Route path="/" element={<Home darkMode={darkMode} sidebar={sidebar} setSidebar={setSidebar} />} />
        <Route path="/works" element={<Works sidebar={sidebar} setSidebar={setSidebar} />} />
      </Routes>
    </div>
  )
}

export default App