import type { LucideIcon } from "lucide-react";

export enum CaseStatus {
  InTrouble = "In Trouble",
  AllGood = "All Good",
  SlippinJimmy = "Slippin' Jimmy",
}

export type Case = {
  id: string;
  clientAlias: string;
  offense: string;
  status: CaseStatus;
};

export type Stat = {
  title: string;
  value: string | number;
  icon: LucideIcon;
};

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const stats = {
  activeCases: 12,
  billableHours: 478,
  successRate: 92,
};

const cases: Case[] = [
  {
    id: "HML-0417",
    clientAlias: "Lalo S.",
    offense: "Travel without approved itinerary",
    status: CaseStatus.InTrouble,
  },
  {
    id: "VGA-0110",
    clientAlias: "Ignacio V.",
    offense: "Unauthorized asset liquidation",
    status: CaseStatus.SlippinJimmy,
  },
  {
    id: "WEX-1968",
    clientAlias: "Kim W.",
    offense: "Pro bono with complications",
    status: CaseStatus.AllGood,
  },
  {
    id: "EHR-2002",
    clientAlias: "Mike E.",
    offense: "Vigilante justice",
    status: CaseStatus.AllGood,
  },
  {
    id: "GMN-0915",
    clientAlias: "Jimmy M.",
    offense: "Billboard defamation",
    status: CaseStatus.SlippinJimmy,
  },
  {
    id: "FRG-0408",
    clientAlias: "Gus F.",
    offense: "DEA compliance audit",
    status: CaseStatus.AllGood,
  },
];

export const mockData = {
  stats,
  cases,
};

export const clientData = {
    caseStatus: CaseStatus.InTrouble,
    caseDetails: "Ongoing investigation regarding unauthorized billboard advertising.",
    lawyer: {
      name: "Saul Goodman",
      firm: "Saul Goodman & Associates",
      motto: "Better Call Saul!",
      phone: "505-503-4455",
    },
    upcomingDates: [
      { date: "2024-08-15", description: "Preliminary Hearing" },
      { date: "2024-09-02", description: "Discovery Deadline" },
    ],
    documents: [
      { name: "Case_Brief_HML-0417.pdf", size: "2.3 MB" },
      { name: "Evidence_Log_Photos.zip", size: "15.8 MB" },
      { name: "Subpoena_Lalo_S.pdf", size: "0.8 MB" },
    ]
};

export const dashboardData = {
  activeCases: {
    data: [
      { status: 'Active', count: 275, fill: 'var(--color-active)' },
      { status: 'Pending', count: 50, fill: 'var(--color-pending)' },
      { status: 'Closed', count: 150, fill: 'var(--color-closed)' },
    ],
    config: {
      count: {
        label: 'Count',
      },
      active: {
        label: 'Active',
        color: 'hsl(var(--chart-1))',
      },
      pending: {
        label: 'Pending',
        color: 'hsl(var(--chart-3))',
      },
      closed: {
        label: 'Closed',
        color: 'hsl(var(--chart-2))',
      },
    },
  },
  upcomingHearings: [
    {
      day: 'Sun',
      date: 27,
      title: 'Scheduled Court Date',
      clients: ['Prirmon', 'Arann - Case #394'],
    },
    {
      day: 'Mon',
      date: 18,
      title: 'Scheduled Court 2022',
      clients: ['Keney', 'Arann - Case #402'],
    },
    {
      day: 'Sun',
      date: 23,
      title: 'Scheduled Court 2022',
      clients: ['Prirmon'],
    },
  ],
  taskSummary: [
    { title: 'Filings', progress: 90, total: 100 },
    { title: 'Research', progress: 115, total: 100 },
    { title: 'Client Meetings', progress: 90, total: 100 },
  ],
  recentActivity: [
    { description: 'Updated Admin Vormer.', time: '20 minutes ago' },
    { description: 'Updated Research.', time: '17 minutes ago' },
    { description: 'Updated Client Meetings.', time: '20 minutes ago' },
  ],
};

export const dashboardStats = [
    { title: 'Total Cases', value: 104 },
    { title: 'Hearing This Week', value: 4 },
    { title: 'Hearing Next Week', value: 2 },
    { title: 'Waiting for Decision', value: 1 },
    { title: 'In Favour', value: 12 },
    { title: 'Against', value: 21 },
    { title: 'Direction', value: 3 },
    { title: ' ', value: ' '},
    { title: 'Closed Cases', value: 2 },
    { title: 'CLOSED', value: 7 },
    { title: 'Sub judice', value: 1 },
    { title: 'Lost', value: 0 },
  ];
