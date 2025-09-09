'use client';
import { useState, useRef, ChangeEvent, DragEvent, useEffect } from 'react';
import { matchFace, type MatchFaceOutput } from '@/ai/flows/face-matching-tool';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, Users, Percent, X, Camera, Video } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

export default function MatchPage() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<MatchFaceOutput | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
    
    const fileInputRef = useRef<HTMLInputElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { toast } = useToast();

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

    const handleFileChange = (file: File | null) => {
        if (file && file.type.startsWith('image/')) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result as string);
            };
            reader.readAsDataURL(file);
            setResults(null);
        } else if (file) {
            toast({
                variant: 'destructive',
                title: 'Invalid File',
                description: 'Please select a valid image file.',
            });
        }
    };

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            
            const dataUrl = canvas.toDataURL('image/jpeg');
            setPreviewUrl(dataUrl);

            canvas.toBlob((blob) => {
                if(blob){
                    const file = new File([blob], "capture.jpg", { type: "image/jpeg" });
                    setSelectedFile(file);
                    setResults(null);
                }
            }, 'image/jpeg');
            setIsCameraOpen(false);
        }
    }


    const onFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        handleFileChange(e.target.files?.[0] ?? null);
    };

    const handleDrag = (e: DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };
    
    const handleDrop = (e: DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        handleFileChange(e.dataTransfer.files?.[0] ?? null);
    };

    const handleSubmit = async () => {
        if (!previewUrl) {
            toast({
                variant: 'destructive',
                title: 'No Photo',
                description: 'Please select or capture a photo to match.',
            });
            return;
        }

        setIsLoading(true);
        setResults(null);
        try {
            const result = await matchFace({ photoDataUri: previewUrl });
            setResults(result);
        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Matching Failed',
                description: 'An error occurred while matching the face. Please try again.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const clearSelection = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setResults(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const renderUploadTab = () => (
        <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
                "relative flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
                dragActive ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
            )}
        >
            <UploadCloud className="w-12 h-12 text-muted-foreground mb-2" />
            <p className="text-center font-semibold">Click to upload or drag & drop</p>
            <p className="text-center text-sm text-muted-foreground">PNG, JPG, or WEBP</p>
            <Input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={onFileInputChange} />
        </div>
    );

    const renderCameraTab = () => (
        <div className="space-y-4">
            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
            <canvas ref={canvasRef} className="hidden" />
            {hasCameraPermission === false && (
                <Alert variant="destructive">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                    Please allow camera access to use this feature. You may need to grant permissions in your browser settings.
                    </AlertDescription>
                </Alert>
            )}
            <Button onClick={handleCapture} className="w-full" disabled={hasCameraPermission !== true}>
                <Camera className="mr-2" /> Capture for Matching
            </Button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h2 className="text-2xl font-bold font-headline">AI Face Matcher</h2>
                <p className="text-muted-foreground">Find potential matches from existing alerts.</p>
            </div>

            <Card>
                <CardContent className="p-4 md:p-6">
                    {!previewUrl ? (
                         <Tabs defaultValue="upload" onValueChange={(value) => setIsCameraOpen(value === 'camera')}>
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="upload"><UploadCloud className="mr-2"/>Upload</TabsTrigger>
                                <TabsTrigger value="camera"><Video className="mr-2"/>Live Camera</TabsTrigger>
                            </TabsList>
                            <TabsContent value="upload" className="mt-4">{renderUploadTab()}</TabsContent>
                            <TabsContent value="camera" className="mt-4">{renderCameraTab()}</TabsContent>
                        </Tabs>
                    ) : (
                        <div className="relative w-full aspect-square max-h-[400px] mx-auto">
                            <Image src={previewUrl} alt="Preview" fill className="object-contain rounded-lg" />
                            <Button variant="destructive" size="icon" className="absolute top-2 right-2 rounded-full h-8 w-8 z-10" onClick={clearSelection}>
                                <X className="h-4 w-4" />
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {previewUrl && (
                <Button onClick={handleSubmit} disabled={isLoading} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6">
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Matching...
                        </>
                    ) : (
                        <>
                            <Users className="mr-2 h-5 w-5" />
                            Find Matches
                        </>
                    )}
                </Button>
            )}

            {results && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-center">{results.matchResults.length > 0 ? 'Potential Matches Found' : 'No Matches Found'}</h3>
                    {results.matchResults.length > 0 ? (
                        results.matchResults.map((match) => (
                            <Card key={match.reportId} className="flex items-center p-4 gap-4">
                                <Image src={`https://picsum.photos/seed/${match.reportId}/100`} width={64} height={64} alt={`Report ${match.reportId}`} className="rounded-lg object-cover" data-ai-hint="portrait animal" />
                                <div className="flex-grow">
                                    <p className="font-semibold">Report ID: {match.reportId}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Progress value={match.confidence * 100} className="w-full h-3" />
                                        <span className="text-sm font-semibold text-primary">{Math.round(match.confidence * 100)}%</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">Confidence Score</p>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <p className="text-center text-muted-foreground">We couldn't find a confident match in our database.</p>
                    )}
                </div>
            )}
        </div>
    );
}
