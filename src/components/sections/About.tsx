"use client"

import { SectionWrapper } from "@/components/layout/SectionWrapper"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function About() {
    return (
        <SectionWrapper id="about" className="bg-background relative z-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Image Column */}
                    <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden rounded-lg shadow-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop"
                            alt="Ankith Madhav Portrait"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700 ease-in-out"
                        />
                    </div>

                    {/* Content Column */}
                    <div className="space-y-8">
                        <div>
                            <p className="text-sm text-primary uppercase tracking-widest font-bold mb-2">2000 – Present</p>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase relative inline-block">
                                I’M ALL ABOUT NAILING IMPRESSIONS.
                                <span className="absolute -bottom-2 left-0 w-1/3 h-1 bg-primary" />
                            </h2>
                        </div>

                        <div className="prose prose-lg dark:prose-invert text-muted-foreground">
                            {/* Clean structured placeholder for biography content */}
                            <p className="opacity-50 italic">
                                [Biography content to be added here. This section is reserved for Ankith Madhav's professional bio, detailing his journey, philosophy, and key milestones in his acting career.]
                            </p>
                        </div>

                        <div className="pt-4">
                            <Button size="lg" className="rounded-full px-8">
                                Download Resume
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    )
}
