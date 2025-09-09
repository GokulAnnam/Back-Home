import { AlertCircle, CheckCircle, Bell } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  type: 'new_alert' | 'match_found' | 'general';
  title: string;
  description: string;
  time: string;
  read: boolean;
};

const notifications: Notification[] = [
  {
    id: '1',
    type: 'new_alert',
    title: 'New Alert: Missing Person',
    description: 'A new alert for a missing person has been reported near you.',
    time: '5m ago',
    read: false,
  },
  {
    id: '2',
    type: 'match_found',
    title: 'Potential Match Found!',
    description: 'Your recent photo upload has a potential match with an existing alert.',
    time: '1h ago',
    read: false,
  },
  {
    id: '3',
    type: 'general',
    title: 'Welcome to Guardian Angel!',
    description: 'Thank you for joining our community of volunteers.',
    time: '1d ago',
    read: true,
  },
  {
    id: '4',
    type: 'new_alert',
    title: 'New Alert: Missing Pet',
    description: 'A golden retriever named "Goldie" was reported missing.',
    time: '2d ago',
    read: true,
  },
];

const NotificationIcon = ({ type }: { type: Notification['type'] }) => {
  switch (type) {
    case 'new_alert':
      return <AlertCircle className="w-6 h-6 text-destructive" />;
    case 'match_found':
      return <CheckCircle className="w-6 h-6 text-green-500" />;
    default:
      return <Bell className="w-6 h-6 text-primary" />;
  }
};

export default function NotificationsPage() {
    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold font-headline">Notifications</h2>
                <p className="text-muted-foreground">Your recent activity and alerts.</p>
            </div>
            <Card>
                <CardContent className="p-0">
                    {notifications.length > 0 ? (
                        <div className="divide-y">
                            {notifications.map((notification, index) => (
                                <div key={notification.id} className={cn("flex items-start gap-4 p-4", !notification.read && "bg-primary/5")}>
                                    <NotificationIcon type={notification.type} />
                                    <div className="flex-grow">
                                        <p className={cn("font-semibold", !notification.read && "text-primary-foreground")}>{notification.title}</p>
                                        <p className="text-sm text-muted-foreground">{notification.description}</p>
                                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                                    </div>
                                    {!notification.read && <div className="w-2.5 h-2.5 rounded-full bg-accent mt-1.5 shrink-0" />}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="p-10 text-center">
                            <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                            <p className="text-muted-foreground">You have no notifications yet.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
