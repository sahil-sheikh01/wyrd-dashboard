import navLinks from "../../data/nav-links.json"

const Sidebar = ({ sidebar, setSidebar }) => {

  const production = navLinks.production;
  const clients = navLinks.clients;
  const internal = navLinks.internal;

  return (
    <div className={`w-[75%] md:w-[25%] h-full absolute md:static flex flex-col gap-6 bg-primary border-r border-secondary/30 p-6 z-20 overflow-y-auto scrollbar-thumb-secondary/30 transition-transform duration-300 ease-out ${sidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
      <p className="text-xl italic">Workspace</p>
      <hr className="text-secondary/30" />

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">PRODUCTION</p>
        {
          production.map((item, index) => (
            <div key={index} className="flex flex-col gap-1 text-secondary/80">
              <a onClick={() => setSidebar(false)} href={item.href}>
                {item.label}
              </a>
            </div>
          ))
        }
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">CLIENTS</p>
        {
          clients.map((item, index) => (
            <div onClick={() => setSidebar(false)} key={index} className="flex flex-col gap-1 text-secondary/80">
              <a href={item.href}>
                {item.label}
              </a>
            </div>
          ))
        }
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">INTERNAL</p>
        {
          internal.map((item, index) => (
            <div onClick={() => setSidebar(false)} key={index} className="flex flex-col gap-1 text-secondary/80">
              <a href={item.href}>
                {item.label}
              </a>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Sidebar