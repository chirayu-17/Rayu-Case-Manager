import { Briefcase, Users, FolderKanban, Banknote } from "lucide-react";
import type { NavLink } from "@/lib/mock-data";

export const navLinks: NavLink[] = [
  {
    href: "/",
    label: "The Office",
    icon: Briefcase,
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
  {
    href: "/billing",
    label: "Billing",
    icon: Banknote,
  },
];
