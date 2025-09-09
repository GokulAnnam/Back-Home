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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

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
  photo: z.instanceof(File).refine(file => file.size > 0, "A photo is required."),
})

export default function ReportPage() {
    const { toast } = useToast()
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<z.infer<typeof reportFormSchema>>({
        resolver: zodResolver(reportFormSchema),
        defaultValues: {
            name: "",
            lastSeenLat: 40.7128,
            lastSeenLng: -74.0060,
            description: "",
        },
    })

    useEffect(() => {
        if (isCameraOpen) {
            const getCameraPermission = async () => {
              try {
                const stream = await navigator.mediaDevices.getUserMedia({video: true});
                setHasCameraPermission(true);
        
                if (videoRef.current) {
                  videoRef.current.srcObject = stream;
                }
              } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                setIsCameraOpen(false);
                toast({
                  variant: 'destructive',
                  title: 'Camera Access Denied',
                  description: 'Please enable camera permissions in your browser settings.',
                });
              }
            };
        
            getCameraPermission();

            return () => {
                const stream = videoRef.current?.srcObject as MediaStream;
                if (stream) {
                    stream.getTracks().forEach(track => track.stop());
                }
            }
        }
    }, [isCameraOpen, toast]);

    function onSubmit(values: z.infer<typeof reportFormSchema>) {
        console.log(values)
        toast({
            title: "Report Submitted",
            description: `Thank you for submitting an alert for ${values.name}.`,
        })
        form.reset();
    }

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            canvas.toBlob((blob) => {
                if(blob){
                    const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
                    form.setValue('photo', file);
                    setIsCameraOpen(false);
                }
            }, 'image/jpeg');
        }
    }
    
    const photoFile = form.watch('photo');
    const photoUrl = photoFile ? URL.createObjectURL(photoFile) : null;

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
                                        {isCameraOpen ? (
                                            <div className="space-y-4">
                                                <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                                                {hasCameraPermission === false && (
                                                    <Alert variant="destructive">
                                                        <AlertTitle>Camera Access Required</AlertTitle>
                                                        <AlertDescription>
                                                        Please allow camera access to use this feature. You may need to grant permissions in your browser settings.
                                                        </AlertDescription>
                                                    </Alert>
                                                )}
                                                <canvas ref={canvasRef} className="hidden" />
                                                <div className="flex gap-2">
                                                    <Button type="button" onClick={handleCapture} className="w-full" disabled={hasCameraPermission !== true}>
                                                        <Camera className="mr-2" /> Capture
                                                    </Button>
                                                    <Button type="button" variant="outline" onClick={() => setIsCameraOpen(false)} className="w-full">
                                                        Close Camera
                                                    </Button>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                <div className="w-full h-48 rounded-lg bg-muted flex items-center justify-center">
                                                    {photoUrl ? (
                                                        <Image src={photoUrl} alt="Preview" layout="fill" objectFit="contain" className="rounded-lg" />
                                                    ) : (
                                                        <Camera className="w-12 h-12 text-muted-foreground" />
                                                    )}
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                                                        <Upload className="mr-2"/> Upload
                                                    </Button>
                                                    <Button type="button" className="w-full" onClick={() => setIsCameraOpen(true)}>
                                                        <Camera className="mr-2"/> Use Camera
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
                                        )}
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
                                        <Input type="number" placeholder="e.g., 7" {...field} />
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
                                    <Image src="https://picsum.photos/seed/map/800/400" alt="Map" layout="fill" objectFit="cover" data-ai-hint="map satellite" />
                                    <div className="absolute inset-0 flex items-center justify-center">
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
