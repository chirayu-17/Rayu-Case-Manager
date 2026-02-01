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

export type Case = {
  id: string;
  clientName: string;
  caseType: CaseType;
  status: CaseStatus;
  nextHearingDate: string | null;
};

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const dashboardStats = {
    totalActiveCases: {
        value: 78,
        trend: "+5 from last month"
    },
    upcomingHearings: {
        value: 12,
        trend: "Next 7 Days"
    },
    pendingTasks: {
        value: 23,
        trend: "Due this week"
    }
}

export const recentCases: Case[] = [
  {
    id: "CS-2024-0183",
    clientName: "Johnathan Doe",
    caseType: CaseType.Criminal,
    status: CaseStatus.HearingScheduled,
    nextHearingDate: "2024-08-15",
  },
  {
    id: "CS-2024-0182",
    clientName: "Jane Smith",
    caseType: CaseType.Civil,
    status: CaseStatus.Open,
    nextHearingDate: null,
  },
  {
    id: "CS-2023-1789",
    clientName: "Acme Corporation",
    caseType: CaseType.Civil,
    status: CaseStatus.Closed,
    nextHearingDate: null,
  },
  {
    id: "CS-2024-0180",
    clientName: "Peter Jones",
    caseType: CaseType.Criminal,
    status: CaseStatus.Urgent,
    nextHearingDate: "2024-07-30",
  },
  {
    id: "CS-2024-0179",
    clientName: "Mary Williams",
    caseType: CaseType.Civil,
    status: CaseStatus.Open,
    nextHearingDate: "2024-09-01",
  },
];