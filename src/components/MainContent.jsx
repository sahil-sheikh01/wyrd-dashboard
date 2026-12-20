import Card from "./Card"
import workData from "../../data/work-items.json";
import WorkContent from "./WorkContent";

const MainContent = ({ darkMode }) => {

  const workItems = workData.items;
  const today = workData.today;

  const date = new Date(today).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "2-digit",
  }).toUpperCase();

  const totalJobs = workItems.length;
  const overdueJobs = workItems.filter((item) => item.due < today && item.status !== "done").length;
  const blockedJobs = workItems.filter((item) => item.status === "blocked").length;
  const dueJobs = workItems.filter((item) => item.due === today && item.status !== "done").length;

  return (
    <div className="min-h-0 flex-1 flex flex-col gap-4 p-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-secondary/60">{date}</p>
        <h1 className="text-2xl">Good morning, team.</h1>
        <p className="text-sm text-secondary/60">Here's your studio overview.</p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <Card jobs={totalJobs} label={"Total Jobs"} color={darkMode ? "text-gray-200" : "text-gray-800"} />
        <Card jobs={overdueJobs} label={"Overdue"} color={darkMode ? "text-red-400" : "text-red-600"} />
        <Card jobs={blockedJobs} label={"Blocked"} color={darkMode ? "text-amber-400" : "text-amber-600"} />
        <Card jobs={dueJobs} label={"Due today"} color={darkMode ? "text-blue-400" : "text-blue-600"} />
      </div>

      <WorkContent />
    </div>
  )
}

export default MainContent