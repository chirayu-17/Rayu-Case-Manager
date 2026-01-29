import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings } from "lucide-react"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const navLinks = [
  { label: "Student", href: "#" },
  { label: "HR", href: "#" },
  { label: "Administration", href: "#" },
  { label: "Campus", href: "#" },
  { label: "Governance", href: "#" },
  { label: "Support", href: "#" },
]

export function Header() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === "user-avatar");
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-8">
          <Link href="/dashboard" className="text-xl font-bold text-gray-800">
            Samarth eGov
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="text-sm font-medium text-gray-500 hover:text-gray-900">
                {link.label}
              </Link>
            ))}
            <Link href="#" className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900">
              <Settings className="w-4 h-4 mr-1" />
              Settings
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right text-sm">
            <p className="font-semibold">Self (demo, Self)</p>
            <p className="text-gray-500">DEMO</p>
          </div>
          <Avatar className="h-9 w-9">
            <AvatarImage src={userAvatar?.imageUrl} data-ai-hint={userAvatar?.imageHint} />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
