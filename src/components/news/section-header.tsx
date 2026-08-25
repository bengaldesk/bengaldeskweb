export function SectionHeader({ title, color }: { title: string; color: string }) {
  return (
    <div
      className="px-4 sm:px-6"
      style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
    >
      <h2 className="py-2 text-lg font-bold text-white sm:text-xl">
        {title}
      </h2>
    </div>
  )
}
