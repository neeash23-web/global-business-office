
export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-[#102B4E] group-hover:text-white">
        <Icon size={28} strokeWidth={1.8} />
      </div>

      <h3 className="text-xl font-bold text-[#102B4E]">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-gray-600">
        {description}
      </p>
    </div>
  )
}
