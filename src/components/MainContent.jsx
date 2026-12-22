import Card from "./Card"
import Table from "./Table";
import { Link } from "react-router-dom";
import { LuMoveRight } from "react-icons/lu";
import workData from "../../data/work-items.json";

const MainContent = ({ darkMode }) => {

  const today = workData.today;
  const workItems = workData.items;

  const date = new Date(today).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "2-digit",
  }).toUpperCase();

  const hour = new Date().getHours();

  let greeting;
  if (hour >= 5 && hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good evening";
  } else {
    greeting = "Good night";
  }

  const totalJobs = workItems.length;
  const overdueJobs = workItems.filter((item) => item.due < today && item.status !== "done").length;
  const blockedJobs = workItems.filter((item) => item.status === "blocked").length;
  const dueJobs = workItems.filter((item) => item.due === today && item.status !== "done").length;

  return (
    <div className="min-h-0 flex-1 flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-secondary/60">{date}</p>
        <h1 className="text-2xl">{greeting}, team.</h1>
        <p className="text-sm text-secondary/60">Here's your studio overview.</p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <Card jobs={totalJobs} label={"Total Jobs"} color={darkMode ? "text-gray-200" : "text-gray-800"} />
        <Card jobs={overdueJobs} label={"Overdue"} color={darkMode ? "text-red-400" : "text-red-600"} />
        <Card jobs={blockedJobs} label={"Blocked"} color={darkMode ? "text-amber-400" : "text-amber-600"} />
        <Card jobs={dueJobs} label={"Due today"} color={darkMode ? "text-blue-400" : "text-blue-600"} />
      </div>

      <div className="flex justify-between items-center">
        <p>All work</p>
        <Link to="/works" className="flex items-center gap-2 text-secondary/60 p-1 cursor-pointer hover:text-secondary">
          View all
          <LuMoveRight />
        </Link>
      </div>

      <Table />
    </div>
  )
}

export default MainContent