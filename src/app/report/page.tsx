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
import { Camera, Send } from "lucide-react"

const reportFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  age: z.coerce.number().positive("Please enter a valid age."),
  type: z.enum(["Person", "Pet"], {
    required_error: "You need to select a report type.",
  }),
  lastSeen: z.string().min(5, {
    message: "Please provide a more detailed location.",
  }),
  description: z.string().max(500, "Description is too long.").optional(),
  photo: z.instanceof(File).refine(file => file.size > 0, "A photo is required."),
})

export default function ReportPage() {
    const { toast } = useToast()
    const form = useForm<z.infer<typeof reportFormSchema>>({
        resolver: zodResolver(reportFormSchema),
        defaultValues: {
            name: "",
            lastSeen: "",
            description: "",
        },
    })

    function onSubmit(values: z.infer<typeof reportFormSchema>) {
        console.log(values)
        toast({
            title: "Report Submitted",
            description: `Thank you for submitting an alert for ${values.name}.`,
        })
        form.reset();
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
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Photo</FormLabel>
                                <FormControl>
                                    <div className="flex items-center gap-4">
                                        <div className="w-24 h-24 rounded-lg bg-muted flex items-center justify-center">
                                            {form.watch('photo') ? (
                                                // eslint-disable-next-line @next/next/no-img-element
                                                <img src={URL.createObjectURL(form.watch('photo'))} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                                            ) : (
                                                <Camera className="w-8 h-8 text-muted-foreground" />
                                            )}
                                        </div>
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            className="file:text-primary file:font-semibold"
                                            onChange={(e) => field.onChange(e.target.files?.[0])}
                                        />
                                    </div>
                                </FormControl>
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

                    <FormField
                        control={form.control}
                        name="lastSeen"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Last Seen Location</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Central Park, near the fountain" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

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
