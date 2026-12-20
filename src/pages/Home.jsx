import MainContent from "../components/MainContent"
import Sidebar from "../components/Sidebar"

const Home = ({ darkMode, sidebar }) => {

  return (
    <div className="flex w-full min-h-0 relative">
      <Sidebar sidebar={sidebar} />
      <MainContent darkMode={darkMode} />
    </div>
  )
}

export default Home