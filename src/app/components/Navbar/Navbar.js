const navItems = [
  {
    name: "Studio",
    href: "#studio",
    color: "bg-purple-300",
    text: "text-purple-950",
    rotate: "-rotate-6",
  },
  {
    name: "Introgami",
    href: "#introgami",
    color: "bg-pink-300",
    text: "text-pink-950",
    rotate: "rotate-3",
  },
  {
    name: "Tmania",
    href: "#tmania",
    color: "bg-gradient-to-br from-pink-300 via-yellow-200 to-blue-300",
    text: "text-pink-950",
    rotate: "-rotate-3",
  },
  {
    name: "Lividi",
    href: "#lividi",
    color: "bg-green-300",
    text: "text-green-950",
    rotate: "rotate-6",
  },
  {
    name: "CSS Playground",
    href: "#cssplayground",
    color: "bg-yellow-300",
    text: "text-yellow-950",
    rotate: "-rotate-3",
  },
];

export default function Navbar() {
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 font-mono">
      <div className="flex items-center justify-center gap-2 rounded-full border-2 border-white/80 bg-white/70 px-5 py-3 shadow-lg backdrop-blur-md">

        {navItems.map((item, index) => (
          <div key={item.name} className="flex items-center">

            {/* Star sticker */}
            <a
              href={item.href}
              className="group flex flex-col items-center gap-1"
            >
              <div
                className={`${item.color} ${item.rotate} flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-white shadow-md transition-all duration-200 group-hover:scale-125 group-hover:rotate-0 group-hover:-translate-y-1`}
              >
                <span className="text-3xl leading-none text-white drop-shadow-sm">
                  ★
                </span>
              </div>

              <span
                className={`${item.text} whitespace-nowrap text-[10px] font-bold transition-colors group-hover:scale-105`}
              >
                {item.name}
              </span>
            </a>

            {/* Connector */}
            {index !== navItems.length - 1 && (
              <div className="mx-2 mb-4 flex items-center gap-1">
                <span className="w-7 border-t-2 border-dashed border-pink-300" />
              </div>
            )}

          </div>
        ))}
      </div>
    </nav>
  );
}