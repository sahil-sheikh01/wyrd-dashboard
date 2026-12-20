
const Card = ({jobs, label, color}) => {
  return (
    <div className={`px-2 pt-4 pb-2 border border-secondary/30 rounded-xl cursor-pointer`}>
      <h2 className={`text-xl font-medium ${color}`}>{jobs}</h2>
      <p className="text-sm text-secondary/60">{label}</p>
    </div>
  )
}

export default Card