'use client'

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronDown, Circle } from "lucide-react"

const sidebarNavs = [
    { title: 'Legal Dashboard', href: '/dashboard' },
    { title: 'Manage Legal', href: '/cases' },
    { title: 'Lawyers', href: '/clients' },
    { title: 'Settings', href: '/billing' },
    { title: 'Reports', href: '/evidence' },
]

export function Sidebar() {
    const pathname = usePathname()
    return (
        <aside className="fixed top-16 left-0 z-30 w-64 h-full bg-white border-r">
            <div className="p-4">
                <button className="w-full flex items-center justify-between p-2 text-left bg-gray-100 rounded-md">
                    <span className="flex items-center text-sm font-semibold">
                        <Circle className="w-2 h-2 mr-2 text-blue-600 fill-current" />
                        LCMS
                    </span>
                    <ChevronDown className="w-4 h-4" />
                </button>
            </div>
            <nav className="px-4">
                <ul>
                    {sidebarNavs.map((nav) => (
                        <li key={nav.title}>
                            <Link 
                                href={nav.href} 
                                className={cn(
                                    "block px-3 py-2 text-sm rounded-md",
                                    pathname === nav.href
                                        ? "font-semibold text-blue-600 bg-blue-50"
                                        : "text-gray-600 hover:bg-gray-50"
                                )}
                            >
                                {nav.title}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    )
}
