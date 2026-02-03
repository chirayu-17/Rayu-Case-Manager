import { Home, Users, FolderKanban } from "lucide-react";
import type { NavLink } from "@/lib/mock-data";

export const navLinks: NavLink[] = [
  {
    href: "/dashboard",
    label: "The Office",
    icon: Home,
  },
  {
    href: "/cases",
    label: "Case Files",
    icon: FolderKanban,
  },
  {
    href: "/clients",
    label: "Clients",
    icon: Users,
  },
];
