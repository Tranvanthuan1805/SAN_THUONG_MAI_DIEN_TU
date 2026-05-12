import Link from "next/link"

const categories = [
  { name: "ReactJS", icon: "⚛️", tag: "reactjs" },
  { name: "Next.js", icon: "▲", tag: "nextjs" },
  { name: "Vue", icon: "💚", tag: "vue" },
  { name: "Flutter", icon: "📱", tag: "flutter" },
  { name: "Laravel", icon: "🔴", tag: "laravel" },
  { name: "Node.js", icon: "🟢", tag: "nodejs" },
  { name: "Django", icon: "🐍", tag: "django" },
  { name: "Spring", icon: "🍃", tag: "spring" },
  { name: "Game", icon: "🎮", tag: "game" },
  { name: "AI / ML", icon: "🤖", tag: "ai" },
]

export default function CategoryBar() {
  return (
    <div className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
          {categories.map((cat) => (
            <Link
              key={cat.tag}
              href={`/products?tag=${cat.tag}`}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-sm hover:bg-primary-50 hover:text-primary-500 transition-colors shrink-0 text-gray-600"
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-xs font-medium whitespace-nowrap">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
