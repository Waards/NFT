import { Instagram, Linkedin, Twitter } from "lucide-react"

const navLinks = ["Home", "How It Works", "Philosophy", "Use Cases"]

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 md:px-28 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="relative w-7 h-7 flex items-center justify-center">
            <div className="absolute w-7 h-7 rounded-full border-2 border-foreground/60" />
            <div className="w-3 h-3 rounded-full border border-foreground/60" />
          </div>
          <span className="font-bold text-base">Mindloop</span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-sm">
          {navLinks.map((link, i) => (
            <div key={link} className="flex items-center gap-2">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                {link}
              </a>
              {i < navLinks.length - 1 && (
                <span className="text-muted-foreground/40">•</span>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {[Instagram, Linkedin, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
