'use client';

import { AppShell } from '@/components/shared/app-shell';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { clientData } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { User, Phone, FileText } from 'lucide-react';

export default function ClientDashboardPage() {
  return (
    <AppShell>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 bg-white">
          <CardHeader>
            <CardTitle>Case Status</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <Badge 
              className={`text-2xl font-bold py-2 px-4 rounded-lg ${
                clientData.caseStatus === 'In Trouble' ? 'bg-destructive text-destructive-foreground' : 'bg-primary text-primary-foreground'
              }`}
            >
              {clientData.caseStatus}
            </Badge>
            <p className="text-muted-foreground mt-4">{clientData.caseDetails}</p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle>The Lawyer's Tab</CardTitle>
            <p className="text-sm text-primary font-bold pt-1">{clientData.lawyer.motto}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <User className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-semibold">{clientData.lawyer.name}</p>
                <p className="text-sm text-muted-foreground">{clientData.lawyer.firm}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <p className="text-sm">{clientData.lawyer.phone}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 bg-white">
          <CardHeader>
            <CardTitle>Upcoming Dates</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {clientData.upcomingDates.map((item) => (
                <li key={item.date} className="flex justify-between items-center">
                  <span className="font-medium">{item.description}</span>
                  <Badge variant="outline" className="text-sm">{item.date}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3 bg-white">
            <CardHeader>
                <CardTitle>Document Vault</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {clientData.documents.map((doc) => (
                        <li key={doc.name} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
                            <div className="flex items-center gap-3">
                                <FileText className="w-5 h-5 text-muted-foreground" />
                                <span className="font-medium text-sm">{doc.name}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">{doc.size}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>

      </div>
    </AppShell>
  );
}
