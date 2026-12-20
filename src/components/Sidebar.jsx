
const Sidebar = ({ sidebar }) => {
  return (
    <div className={`w-[75%] md:w-[25%] h-full absolute md:static flex flex-col gap-6 bg-primary border-r border-secondary/30 p-6 overflow-y-auto scrollbar-thumb-secondary/30 transition-transform duration-300 ease-out ${sidebar ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
      <p className="text-xl italic">Workspace</p>
      <hr className="text-secondary/30" />

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">PRODUCTION</p>
        <div className="flex flex-col gap-1 text-secondary/80">
          <a href="#all-work" className="text-secondary">All work</a>
          <a href="#shoots">Shoots</a>
          <a href="#posts">Posts</a>
          <a href="#deliveries">Deliveries</a>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">CLIENTS</p>
        <div className="flex flex-col gap-1 text-secondary/80">
          <a href="#sunrise-foods">Sunrise Foods</a>
          <a href="#kestrel-motors">Kestrel Motors</a>
          <a href="#bloom-skincare">Bloom Skincare</a>
          <a href="#northwind-telecom">Northwind Telecom</a>
          <a href="#halo-jewellers">Halo Jewellers</a>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-secondary/60 text-sm">INTERNAL</p>
        <div className="flex flex-col gap-1 text-secondary/80">
          <a href="#admin">Admin</a>
          <a href="#hiring">Hiring</a>
        </div>
      </div>
    </div>
  )
}

export default Sidebar