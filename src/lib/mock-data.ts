import type { LucideIcon } from "lucide-react";

export enum CaseStatus {
  Open = "Open",
  Closed = "Closed",
  HearingScheduled = "Hearing Scheduled",
  Urgent = "Urgent",
}

export enum CaseType {
    Civil = "Civil",
    Criminal = "Criminal",
}

// This represents a case document fetched from Firestore
export type Case = {
  id: string;
  clientAlias: string;
  clientId: string;
  ownerId: string;
  offense: string;
  status: CaseStatus;
  createdAt: any; // Firestore Timestamp
  nextHearingDate?: any; // Firestore Timestamp
};

// This represents a client document fetched from Firestore
export type Client = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    ownerId: string;
    createdAt: any; // Firestore Timestamp
}

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};
