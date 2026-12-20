import { useState } from "react";
import workData from "../../data/work-items.json";
import { LuBan, LuCircle, LuCircleCheck, LuEye, LuLoaderCircle, LuMoveRight } from "react-icons/lu";
import { Link } from "react-router-dom";

const WorkContent = () => {

  const workItems = workData.items;
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = workItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const colors = {
    todo: "bg-slate-200 text-slate-700",
    in_progress: "bg-blue-100 text-blue-700",
    client_review: "bg-violet-100 text-violet-700",
    blocked: "bg-rose-100 text-rose-700",
    done: "bg-emerald-100 text-emerald-700",
  };

  const icons = {
    todo: <LuCircle />,
    in_progress: <LuLoaderCircle />,
    client_review: <LuEye />,
    blocked: <LuBan />,
    done: <LuCircleCheck />,
  };

  return (
    <div className="min-h-0 flex-1 flex flex-col gap-4">
      <div className="flex justify-between">
        <p>All work</p>
        <Link to="/works" className="flex items-center gap-2 text-secondary/60 cursor-pointer hover:text-secondary">
          View all
          <LuMoveRight />
        </Link>
      </div>
      <div className="min-h-0 flex flex-col border border-secondary/30 rounded-xl">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search works..."
          className="w-full p-4 outline-none"
        />
        <hr className="mx-4 text-secondary/30" />
        <div className="flex-1 overflow-y-auto scrollbar-thumb-secondary/30">
          {
            filteredItems.length > 0 ?
              filteredItems.map((item) => (
                <div key={item.id}>
                  <div className="px-6 py-4 cursor-pointer">
                    <div className="flex justify-between items-center text-sm">
                      <p>{item.title}</p>
                      <div className={`flex items-center gap-2 px-3 py-1 font-medium rounded-full ${colors[item.status]}`}>
                        <span className="md:hidden">
                          {icons[item.status]}
                        </span>
                        <p className="hidden md:block">
                          {item.status.replace("_", " ")}
                        </p>
                      </div>
                    </div>
                  </div>
                  <hr className="mx-4 text-secondary/30" />
                </div>
              )) : <p className="my-20 text-center text-secondary/60">There's no work found. <br /> Try changing your search term.</p>
          }
        </div>
      </div>
    </div>
  )
}

export default WorkContent