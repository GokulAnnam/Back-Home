

'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Camera, Send, Upload, MapPin, LocateFixed } from "lucide-react"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"

const reportFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  age: z.coerce.number().positive("Please enter a valid age."),
  type: z.enum(["Person", "Pet"], {
    required_error: "You need to select a report type.",
  }),
  lastSeenLat: z.number(),
  lastSeenLng: z.number(),
  description: z.string().max(500, "Description is too long.").optional(),
  photo: z.any().optional(),
})

export default function ReportPage() {
    const { toast } = useToast()
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    const [isClient, setIsClient] = useState(false);

    const form = useForm<z.infer<typeof reportFormSchema>>({
        resolver: zodResolver(reportFormSchema),
        defaultValues: {
            name: "",
            // age will be set to an empty string for the input, but validated as a number.
            age: undefined,
            type: undefined,
            lastSeenLat: 40.7128,
            lastSeenLng: -74.0060,
            description: "",
        },
    })

    useEffect(() => {
        setIsClient(true);
        form.reset({
            name: "",
            age: undefined,
            type: undefined,
            lastSeenLat: 40.7128,
            lastSeenLng: -74.0060,
            description: "",
            photo: undefined,
        });
    }, [form]);
    
    const photoFile = form.watch('photo');

    useEffect(() => {
        let objectUrl: string | undefined;
        if (photoFile && photoFile instanceof File) {
            objectUrl = URL.createObjectURL(photoFile);
            setPhotoUrl(objectUrl);
        } else {
            setPhotoUrl(null);
        }

        return () => {
            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };
    }, [photoFile]);


    function onSubmit(values: z.infer<typeof reportFormSchema>) {
        console.log(values)
        toast({
            title: "Report Submitted",
            description: `Thank you for submitting an alert for ${values.name}.`,
        })
        form.reset();
        setPhotoUrl(null);
    }
    
    if (!isClient) {
        return null;
    }

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold font-headline">Report a Missing Person or Pet</h2>
                <p className="text-muted-foreground">Fill in the details below to create an alert.</p>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="photo"
                        render={() => (
                            <FormItem>
                                <FormLabel>Photo</FormLabel>
                                <Card>
                                    <CardContent className="p-4">
                                        <div className="space-y-4">
                                            <div className="relative w-full h-48 rounded-lg bg-muted flex items-center justify-center">
                                                {photoUrl ? (
                                                    <Image src={photoUrl} alt="Preview" fill objectFit="contain" className="rounded-lg" />
                                                ) : (
                                                    <Camera className="w-12 h-12 text-muted-foreground" />
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                                    <Upload className="mr-2"/> Upload Photo
                                                </Button>
                                            </div>
                                            <Input 
                                                ref={fileInputRef}
                                                type="file" 
                                                accept="image/*" 
                                                className="hidden" 
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) form.setValue('photo', file);
                                                }}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                                <FormDescription>A clear, recent photo is crucial.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., John Doe or Buddy" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                            control={form.control}
                            name="age"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Age</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="e.g., 7" {...field} value={field.value ?? ''} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="type"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="Person">Person</SelectItem>
                                            <SelectItem value="Pet">Pet</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    
                    <FormItem>
                        <FormLabel>Last Seen Location</FormLabel>
                        <Card>
                            <CardContent className="p-2 space-y-2">
                                <div className="relative w-full h-48 rounded-lg bg-muted overflow-hidden">
                                     <Image 
                                        src="https://images.unsplash.com/photo-1648194032362-7478955f1364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8Z29vZ2xlJTIwbWFwcyUyMHZpZXd8ZW58MHx8fHwxNzU3NDM0Mzc2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                                        alt="Satellite map view"
                                        fill
                                        className="object-cover"
                                        data-ai-hint="satellite map"
                                     />
                                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                        <MapPin className="w-8 h-8 text-destructive drop-shadow-lg" />
                                    </div>
                                    <Button size="icon" variant="secondary" className="absolute top-2 right-2">
                                        <LocateFixed />
                                    </Button>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                      <Label htmlFor="lat" className="text-xs">Latitude</Label>
                                      <Input id="lat" readOnly value={form.watch('lastSeenLat')} />
                                    </div>
                                    <div>
                                      <Label htmlFor="lng" className="text-xs">Longitude</Label>
                                      <Input id="lng" readOnly value={form.watch('lastSeenLng')} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                        <FormDescription>Drag the pin on the map to set the location.</FormDescription>
                    </FormItem>


                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Additional Details</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Include details like clothing, distinguishing marks, or behavior."
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>
                                <FormDescription>
                                    Any extra information can be helpful.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6">
                        <Send className="mr-2 h-5 w-5" />
                        Submit Alert
                    </Button>
                </form>
            </Form>
        </div>
    )
}
