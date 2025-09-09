
'use client';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { LogOut, ShieldCheck, BellRing, UserCircle, Phone } from "lucide-react";
import Link from 'next/link';

const settings = [
    {
        icon: UserCircle,
        title: "Edit Profile",
        description: "Update your name and contact information."
    },
    {
        icon: ShieldCheck,
        title: "Privacy & Security",
        description: "Manage how your data is used."
    },
    {
        icon: BellRing,
        title: "Notification Settings",
        description: "Choose what alerts you receive."
    }
]

export default function ProfilePage() {
    return (
        <div className="space-y-6">
            <Card className="shadow-lg">
                <CardHeader className="p-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="w-20 h-20 border-2 border-primary">
                            <AvatarImage src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxza3l8ZW58MHx8fHwxNzU3NDQwMTYyfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Gokul Annam" data-ai-hint="sky" />
                            <AvatarFallback>GA</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                            <CardTitle className="text-2xl font-headline">Gokul Annam</CardTitle>
                            <CardDescription className="flex items-center gap-2">
                                <Phone className="w-3 h-3"/> +91 7093525818
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <Card>
                 <CardHeader>
                    <CardTitle>Settings</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-2">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                            <p className="font-medium">Volunteer Availability</p>
                            <p className="text-sm text-muted-foreground">
                                Receive notifications for nearby alerts.
                            </p>
                        </div>
                        <Switch id="volunteer-status" defaultChecked aria-label="Toggle volunteer availability" />
                    </div>
                    {settings.map(item => (
                        <div key={item.title} className="flex items-center justify-between rounded-lg border p-4 cursor-pointer hover:bg-muted/50">
                            <div className="flex items-center gap-4">
                                <item.icon className="w-6 h-6 text-muted-foreground" />
                                <div className="space-y-0.5">
                                    <p className="font-medium">{item.title}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                 </CardContent>
            </Card>
            
            <Link href="/login" className="w-full">
                <Button variant="destructive" className="w-full text-md py-5">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                </Button>
            </Link>
        </div>
    )
}
