
import { ArrowLeft, MapPin, Share2, Phone, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Alert } from '@/components/AlertCard';

// This is a temporary mock data store. In a real application, you would fetch this from Firestore.
const mockAlerts: Alert[] = [
  {
    id: "1",
    name: "Ramu",
    age: 5,
    type: "Person",
    status: "Missing",
    imageUrl: "https://images.unsplash.com/photo-1581420289060-086e052094bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMGluZGlhbiUyMGtpZHxlbnwwfHx8fDE3NTc0MzU2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "child portrait",
    lastSeen: "Central Park, Visakhapatnam",
    timeSince: "2 hours",
  },
  {
    id: "2",
    name: "Buddy",
    age: 5,
    type: "Pet",
    status: "Missing",
    imageUrl: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXQlMjBkb2d8ZW58MHx8fHwxNzU3NDI1ODA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "golden retriever",
    lastSeen: "MVP Colony, Visakhapatnam",
    timeSince: "1 day",
  },
    {
    id: "3",
    name: "Surayya",
    age: 60,
    type: "Person",
    status: "Missing",
    imageUrl: "https://images.unsplash.com/photo-1524081081171-7960da1de373?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxpbmRpYW4lMjBvbGQlMjBtYW58ZW58MHx8fHwxNzU3NDM2MTQ0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    imageHint: "older man",
    lastSeen: "RK Beach, Visakhapatnam",
    timeSince: "5 hours",
  },
];


export default function AlertDetailsPage({ params: { id } }: { params: { id: string } }) {
    const alert = mockAlerts.find(a => a.id === id);

    if (!alert) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-2xl font-bold">Alert not found</h2>
                <p className="text-muted-foreground">The alert you are looking for does not exist or has been removed.</p>
                <Button asChild variant="link" className="mt-4">
                    <Link href="/">
                        <ArrowLeft className="mr-2" /> Go back to alerts
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-4 pb-16">
             <Button asChild variant="ghost" className="mb-2 -ml-4">
                <Link href="/">
                    <ArrowLeft />
                    Back to Alerts
                </Link>
            </Button>
            <Card className="overflow-hidden">
                <CardHeader className="p-0">
                    <div className="relative w-full h-80">
                        <Image
                            src={alert.imageUrl}
                            alt={`Photo of ${alert.name}`}
                            fill
                            className="object-cover object-center"
                            data-ai-hint={alert.imageHint}
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-bold font-headline">{alert.name}</CardTitle>
                            <CardDescription>Age: {alert.age} &bull; {alert.type}</CardDescription>
                        </div>
                        <Badge variant={alert.status === 'Missing' ? 'destructive' : 'default'} className="capitalize text-base">{alert.status}</Badge>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Last Known Location</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-start gap-3 text-sm">
                        <MapPin className="w-5 h-5 mt-0.5 text-primary shrink-0" />
                        <div>
                            <p className="font-semibold">{alert.lastSeen}</p>
                            <p className="text-muted-foreground">Reported {alert.timeSince} ago</p>
                        </div>
                    </div>
                    <div className="relative w-full h-48 rounded-lg bg-muted overflow-hidden mt-3">
                         <Image
                            src="https://images.unsplash.com/photo-1542382257-80dedb725088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8bWFwJTIwdmlldyUyMG9mJTIwY2l0eXxlbnwwfHx8fDE3NTc0NDEzNTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Map of last known location"
                            fill
                            className="object-cover"
                            data-ai-hint="map view"
                        />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <MapPin className="w-8 h-8 text-destructive drop-shadow-lg" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Additional Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        No additional details were provided for this alert. Please report any sightings to the authorities.
                    </p>
                </CardContent>
            </Card>
            
            <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-background/80 backdrop-blur-sm p-3 border-t grid grid-cols-3 gap-2">
                <Button variant="outline">
                    <Phone className="mr-2" /> Notify
                </Button>
                <Button variant="outline">
                    <Share2 className="mr-2"/> Share
                </Button>
                 <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                    <Link href="/match">
                        <Search className="mr-2"/> Report Sighting
                    </Link>
                </Button>
            </div>
        </div>
    );
}
