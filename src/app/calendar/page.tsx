
'use client';

import { useState, useMemo } from 'react';
import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { useFirestore, useUser, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Case } from '@/lib/mock-data';
import { format, isSameDay } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';
import { StatusBadge } from '@/components/cases/status-badge';
import { CalendarCheck2 } from 'lucide-react';

export default function CalendarPage() {
    const { user, isUserLoading } = useUser();
    const firestore = useFirestore();

    // Fetch all cases for the user
    const casesQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(collection(firestore, 'cases'), where('ownerId', '==', user.uid));
    }, [firestore, user]);

    const { data: cases, isLoading } = useCollection<Case>(casesQuery);

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

    // Memoize hearing dates and cases for the selected day
    const { hearingDates, casesOnSelectedDay } = useMemo(() => {
        if (!cases) return { hearingDates: [], casesOnSelectedDay: [] };

        const dates = cases
            .filter(c => c.nextHearingDate && c.nextHearingDate.toDate)
            .map(c => c.nextHearingDate.toDate());

        const selected = selectedDate
            ? cases.filter(c => c.nextHearingDate && c.nextHearingDate.toDate && isSameDay(c.nextHearingDate.toDate(), selectedDate))
            : [];
            
        // Sort selected cases by time
        selected.sort((a, b) => {
            const timeA = a.nextHearingDate?.toDate().getTime() || 0;
            const timeB = b.nextHearingDate?.toDate().getTime() || 0;
            return timeA - timeB;
        });
            
        return { hearingDates: dates, casesOnSelectedDay: selected };
    }, [cases, selectedDate]);


  return (
    <AppShell>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-[1fr_400px]">
        <Card>
          <CardHeader>
            <CardTitle>Case Calendar</CardTitle>
            <CardDescription>Upcoming hearings and deadlines.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading || isUserLoading ? (
                <div className="p-4">
                    <Skeleton className="w-full h-[350px] rounded-lg" />
                </div>
            ) : (
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="w-full"
                    modifiers={{
                        hearing: hearingDates,
                    }}
                    modifiersClassNames={{
                        hearing: 'bg-primary/20 rounded-full',
                    }}
                />
            )}
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>
                    {selectedDate ? format(selectedDate, 'PPP') : 'Select a Date'}
                </CardTitle>
                <CardDescription>Events scheduled for this day.</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading || isUserLoading ? (
                    <div className="space-y-4">
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                ) : casesOnSelectedDay.length > 0 ? (
                    <div className="space-y-4">
                       {casesOnSelectedDay.map(caseItem => (
                            <div key={caseItem.id} className="rounded-lg border bg-card p-4 transition-all hover:shadow-md">
                                <div className="flex justify-between items-start mb-2">
                                    <p className="font-semibold text-primary">{caseItem.clientAlias}</p>
                                    {caseItem.nextHearingDate?.toDate && (
                                        <p className="text-sm font-medium text-muted-foreground bg-muted px-2 py-1 rounded-md">
                                            {format(caseItem.nextHearingDate.toDate(), 'p')}
                                        </p>
                                    )}
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">{caseItem.offense}</p>
                                <StatusBadge status={caseItem.status} />
                            </div>
                       ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center py-10">
                        <CalendarCheck2 className="h-12 w-12 text-muted-foreground/50" />
                        <p className="text-muted-foreground mt-4">No hearings scheduled for this day.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
