"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { SectionWrapper } from "@/components/layout/SectionWrapper"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Send } from "lucide-react"

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Name must be at least 2 characters.",
    }),
    email: z.string().email({
        message: "Please enter a valid email address.",
    }),
    message: z.string().min(10, {
        message: "Message must be at least 10 characters.",
    }),
})

export function Contact() {
    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const [isSuccess, setIsSuccess] = React.useState(false)

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsSubmitting(true)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000))
        console.log(values)
        setIsSubmitting(false)
        setIsSuccess(true)
    }

    return (
        <SectionWrapper id="contact" className="bg-background relative">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center uppercase tracking-widest">
                    Contact
                </h2>
                <p className="text-center text-muted-foreground mb-12 text-lg">
                    Feel free to contact me anytime. I will get back to you as soon as I can!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                        <div className="space-y-6 text-lg">
                            <div>
                                <p className="font-bold text-muted-foreground text-sm uppercase mb-1">Email</p>
                                <p>infogetintouch@gmail.com</p>
                            </div>

                            <div>
                                <p className="font-bold text-muted-foreground text-sm uppercase mb-1">Phone</p>
                                <p>+91 99 99 99 9999</p>
                            </div>

                            <div>
                                <p className="font-bold text-muted-foreground text-sm uppercase mb-1">Address</p>
                                <p>19 SA Street, UK</p>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-card p-6 md:p-8 rounded-xl shadow-lg border border-border/50">
                        {isSuccess ? (
                            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Send className="text-primary w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold">Message Sent!</h3>
                                <p className="text-muted-foreground">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                                <Button onClick={() => setIsSuccess(false)} variant="outline">Send Another</Button>
                            </div>
                        ) : (
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium">Name</label>
                                    <Input
                                        id="name"
                                        placeholder="Your Name"
                                        {...form.register("name")}
                                        className={form.formState.errors.name ? "border-destructive" : ""}
                                    />
                                    {form.formState.errors.name && (
                                        <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium">Email</label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="your@email.com"
                                        {...form.register("email")}
                                        className={form.formState.errors.email ? "border-destructive" : ""}
                                    />
                                    {form.formState.errors.email && (
                                        <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                                    <Textarea
                                        id="message"
                                        placeholder="Your message..."
                                        rows={4}
                                        {...form.register("message")}
                                        className={form.formState.errors.message ? "border-destructive" : ""}
                                    />
                                    {form.formState.errors.message && (
                                        <p className="text-sm text-destructive">{form.formState.errors.message.message}</p>
                                    )}
                                </div>

                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        "Send Message"
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
