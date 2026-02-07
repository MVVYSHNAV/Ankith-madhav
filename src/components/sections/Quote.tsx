"use client"

import { SectionWrapper } from "@/components/layout/SectionWrapper"

export function Quote() {
    return (
        <SectionWrapper className="bg-background py-20 text-center">
            <div className="container mx-auto px-4">
                <blockquote className="text-2xl md:text-4xl font-serif italic max-w-4xl mx-auto leading-relaxed">
                    "I always want the audience to outguess me, and then I double-cross them."
                </blockquote>
            </div>
        </SectionWrapper>
    )
}
