export default function SkillCard({ name, icon: Icon, color }) {
  return (
    <div
      className="bg-slate-800 border border-slate-700 p-6 rounded-2xl 
                    hover:border-blue-500 hover:-translate-y-1 
                    transition-all duration-300 shadow-md flex flex-col items-center"
    >
      {Icon && <Icon className={`text-5xl mb-3 ${color}`} />}

      <h3 className="text-white font-medium text-center">{name}</h3>
    </div>
  );
}
