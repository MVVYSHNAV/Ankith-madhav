"use client"

import { SectionWrapper } from "@/components/layout/SectionWrapper"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { Quote } from "lucide-react"

const awards = [
    { year: "2023", title: "Best Actor", festival: "Cannes Film Festival", project: "The Last Horizon" },
    { year: "2022", title: "Outstanding Performance", festival: "Sundance", project: "Midnight Echoes" },
    { year: "2020", title: "Best Supporting Actor", festival: "BAFTA", project: "Redemption" },
]

const testimonials = [
    { text: "A powerhouse of emotion. He transforms completely into every character.", author: "Christopher Nolan" },
    { text: "One of the most dedicated and versatile actors I've worked with.", author: "Denis Villeneuve" },
    { text: "His presence on screen is magnetic. A true star in the making.", author: "Greta Gerwig" },
]

export function Awards() {
    return (
        <SectionWrapper id="awards" className="bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    {/* Awards Column */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-8 uppercase tracking-widest">Recognition</h2>
                        <div className="space-y-8">
                            {awards.map((award, index) => (
                                <div key={index} className="border-l-2 border-primary pl-6 py-2 hover:bg-muted/50 transition-colors">
                                    <p className="text-sm text-primary font-bold mb-1">{award.year}</p>
                                    <h3 className="text-xl font-bold text-foreground">{award.title}</h3>
                                    <p className="text-muted-foreground">{award.festival}</p>
                                    <p className="text-sm text-muted-foreground italic mt-1">{award.project}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Testimonials Column */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-8 uppercase tracking-widest">Press</h2>
                        <div className="bg-card p-8 rounded-xl shadow-lg relative">
                            <Quote className="absolute top-4 left-4 text-primary/20 w-12 h-12" />
                            <Carousel className="w-full">
                                <CarouselContent>
                                    {testimonials.map((item, index) => (
                                        <CarouselItem key={index}>
                                            <div className="py-8 text-center">
                                                <p className="text-xl md:text-2xl font-serif italic mb-6">"{item.text}"</p>
                                                <p className="font-bold uppercase tracking-widest text-primary">— {item.author}</p>
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                <div className="flex justify-center gap-4 mt-4">
                                    <CarouselPrevious className="static translate-y-0" />
                                    <CarouselNext className="static translate-y-0" />
                                </div>
                            </Carousel>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
