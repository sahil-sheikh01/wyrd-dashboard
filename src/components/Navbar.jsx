import { useEffect } from "react"
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu"

const Navbar = ({ darkMode, setDarkMode, sidebar, setSidebar }) => {

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <nav className="flex justify-between items-center border-b border-secondary/30 px-5 py-3 md:px-10 md:py-5">
      <div className="flex items-center gap-2">
        <button onClick={() => setSidebar(!sidebar)} className="flex md:hidden p-1 cursor-pointer">
          {
            sidebar ? <LuX /> : <LuMenu />
          }
        </button>
        <a href="/" className="text-xl font-display">Wyrd</a>
      </div>
      <div onClick={() => setDarkMode(!darkMode)} className="p-1 cursor-pointer">
        {
          darkMode ? <LuSun /> : <LuMoon />
        }
      </div>
    </nav>
  )
}

export default Navbar