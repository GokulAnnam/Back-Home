
import { AlertCard, type Alert } from "@/components/AlertCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";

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

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold font-headline">Welcome, Volunteer!</h2>
        <p className="text-muted-foreground">Recent alerts in the community. Your help is invaluable.</p>
      </div>

      {mockAlerts.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {mockAlerts.map(alert => (
            <AlertCard key={alert.id} alert={alert} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">No active alerts right now.</p>
          <p className="text-sm text-muted-foreground">You can be the first to report.</p>
          <Button asChild variant="link" className="mt-2 text-accent">
            <Link href="/report">Report a New Alert</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
