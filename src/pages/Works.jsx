import { useState } from "react";
import { LuX } from "react-icons/lu";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar"
import Table from "../components/Table"
import workData from "../../data/work-items.json"

const Works = ({ sidebar, setSidebar }) => {

  const [searchQuery, setSearchQuery] = useState("");

  const workItems = workData.items;
  const filteredItems = workItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-0 flex flex-1 relative">
      {
        sidebar &&
        <div onClick={() => setSidebar(false)} className="absolute inset-0 bg-black/30 z-10 md:hidden"></div>
      }
      <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      <div className="min-h-0 flex-1 flex flex-col gap-4 p-4">
        <div className="flex justify-between">
          <p>All work ({filteredItems.length})</p>
          <Link to="/" className="text-secondary/60 text-lg p-1 cursor-pointer hover:text-secondary">
            <LuX />
          </Link>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search works..."
          className="w-full p-4 border border-secondary/30 rounded-xl outline-none"
        />

        <Table searchQuery={searchQuery} />
      </div>
    </div>
  )
}

export default Works