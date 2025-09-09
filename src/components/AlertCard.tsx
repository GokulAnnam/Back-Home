import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

export type Alert = {
  id: string;
  name: string;
  age: number;
  type: 'Person' | 'Pet';
  status: 'Missing' | 'Found';
  imageUrl: string;
  imageHint: string;
  lastSeen: string;
  timeSince: string;
};

export const AlertCard = ({ alert }: { alert: Alert }) => (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="p-0">
            <div className="relative w-full h-48">
                <Image 
                    src={alert.imageUrl} 
                    alt={`Photo of ${alert.name}`} 
                    fill 
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    data-ai-hint={alert.imageHint}
                />
            </div>
        </CardHeader>
        <CardContent className="p-4">
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-lg font-bold font-headline">{alert.name}</CardTitle>
                    <CardDescription>Age: {alert.age} &bull; {alert.type}</CardDescription>
                </div>
                <Badge variant={alert.status === 'Missing' ? 'destructive' : 'default'} className="capitalize">{alert.status}</Badge>
            </div>
            <div className="flex items-center text-sm text-muted-foreground mt-2">
                <MapPin className="w-4 h-4 mr-1.5 shrink-0" />
                <span className="truncate">Last seen: {alert.lastSeen}</span>
            </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <p className="text-xs text-muted-foreground">{alert.timeSince} ago</p>
            <Button asChild variant="outline" size="sm">
                <Link href={`/alerts/${alert.id}`}>View Details</Link>
            </Button>
        </CardFooter>
    </Card>
);