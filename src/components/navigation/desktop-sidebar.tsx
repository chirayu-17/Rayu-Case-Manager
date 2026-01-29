import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { navLinks } from "./nav-links";
import { Separator } from "@/components/ui/separator";

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col fixed top-0 left-0 h-full w-56 bg-black border-r border-border">
      <div className="p-6">
        <Link href="/dashboard" className="block">
          <h1 className="font-headline text-2xl text-primary">
            RayuSH
          </h1>
          <p className="font-code text-sm text-muted-foreground">Case Manager</p>
        </Link>
      </div>

      <Separator className="bg-border" />
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 font-code transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-primary"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Separator className="bg-border" />

      <div className="p-4 font-code text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} RayuSH Law.</p>
        <p>All Rights Reserved. Or are they?</p>
      </div>
    </aside>
  );
}
