import MainContent from "../components/MainContent"
import Sidebar from "../components/Sidebar"

const Home = ({ darkMode, sidebar, setSidebar }) => {

  return (
    <div className="w-full min-h-0 flex  relative">
      {
        sidebar &&
        <div onClick={() => setSidebar(false)} className="absolute inset-0 bg-black/30 z-10 md:hidden"></div>
      }
      <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      <MainContent darkMode={darkMode} />
    </div>
  )
}

export default Home