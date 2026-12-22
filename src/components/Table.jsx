import { LuBan, LuCircle, LuCircleCheck, LuEye, LuLoaderCircle } from "react-icons/lu"
import workData from "../../data/work-items.json"
import { useState } from "react";

const Table = ({ searchQuery }) => {

  const [activeStatus, setActiveStatus] = useState(null);

  const today = workData.today;
  const workItems = workData.items;

  const status = {
    todo: "To do",
    in_progress: "Progress",
    client_review: "Review",
    blocked: "Blocked",
    done: "Done",
  };

  const statusColors = {
    todo: "bg-slate-200 text-slate-700",
    in_progress: "bg-blue-100 text-blue-700",
    client_review: "bg-violet-100 text-violet-700",
    blocked: "bg-rose-100 text-rose-700",
    done: "bg-emerald-100 text-emerald-700",
  };

  const statusIcons = {
    todo: <LuCircle />,
    in_progress: <LuLoaderCircle />,
    client_review: <LuEye />,
    blocked: <LuBan />,
    done: <LuCircleCheck />,
  };

  const filteredItems = workItems.filter((item) =>
    item.title.toLowerCase().includes((searchQuery || "").toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="flex-1 flex flex-col border border-secondary/30 rounded-xl overflow-y-auto scrollbar-thumb-secondary/30">
      <div className="sticky top-0 hidden lg:grid grid-cols-[0.5fr_2fr_1fr_1fr_1fr] bg-primary border-b border-secondary/30 mx-4 py-4 z-10">
        <p>ID</p>
        <p>Title</p>
        <p>Client</p>
        <p>Status</p>
        <p>Due</p>
      </div>
      {
        filteredItems.length > 0 ?
          filteredItems.map((item) => (
            <div key={item.id} className="grid grid-cols-[0.5fr_1fr_0.5fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-2 border-b border-secondary/30 mx-4 py-4 text-sm">
              <p className="text-secondary/60">{item.id}</p>
              <div>
                <p>{item.title}</p>
                <p className="text-secondary/60">{item.type}</p>
              </div>
              <p>{item.client}</p>
              <div className={`w-fit h-fit flex px-3 py-1 font-medium rounded-full relative ${statusColors[item.status]}`}>
                <button onClick={() => setActiveStatus(activeStatus === item.id ? null : item.id)}>
                  <span className="md:hidden">{statusIcons[item.status]}</span>
                  <p className="hidden md:block">
                    {status[item.status]}
                  </p>
                </button>
                {
                  activeStatus === item.id &&
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-secondary/60 text-primary text-xs whitespace-nowrap px-2 py-1 rounded-full shadow-md md:hidden">
                    {status[item.status]}
                  </span>
                }
              </div>
              <p className="md:hidden"></p>
              <p className={`${item.due < today && item.status !== "done" ? "text-rose-500" : ""}`}>{formatDate(item.due)}</p>
            </div>
          )) :
          <div className="flex-1 flex justify-center items-center text-center text-secondary/60">
            <p>There's no work found. <br /> Try changing your search term.</p>
          </div>
      }
    </div>

  )
}

export default Table