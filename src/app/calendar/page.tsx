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
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Case Calendar</CardTitle>
            <CardDescription>Upcoming hearings and deadlines.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading || isUserLoading ? (
                <Skeleton className="w-full h-[350px]" />
            ) : (
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border p-0"
                    modifiers={{
                        hearing: hearingDates,
                    }}
                    modifiersClassNames={{
                        hearing: 'bg-primary/20 text-primary font-bold rounded-md',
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
                        <Skeleton className="h-16 w-full" />
                        <Skeleton className="h-16 w-full" />
                    </div>
                ) : casesOnSelectedDay.length > 0 ? (
                    <div className="space-y-4">
                       {casesOnSelectedDay.map(caseItem => (
                            <div key={caseItem.id} className="p-3 bg-muted/50 rounded-lg">
                                <div className="flex justify-between items-start gap-2">
                                    <div>
                                        <p className="font-semibold text-sm">{caseItem.clientAlias}</p>
                                        <p className="text-xs text-muted-foreground truncate max-w-40">{caseItem.offense}</p>
                                    </div>
                                    {caseItem.nextHearingDate && (
                                        <p className="text-xs shrink-0 font-mono text-muted-foreground">
                                            {format(caseItem.nextHearingDate.toDate(), 'p')}
                                        </p>
                                    )}
                                </div>
                                <div className="mt-2">
                                    <StatusBadge status={caseItem.status} />
                                </div>
                            </div>
                       ))}
                    </div>
                ) : (
                    <div className="text-center py-10">
                        <p className="text-muted-foreground">No hearings scheduled for this day.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
