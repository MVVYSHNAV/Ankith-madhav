"use client"

import { useState } from "react"
import { SectionWrapper } from "@/components/layout/SectionWrapper"
import { Play } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"

export function Showreel() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <SectionWrapper id="showreel" className="bg-black text-white relative py-0 md:py-0 h-[60vh] md:h-screen flex items-center justify-center">
            <div
                className="absolute inset-0 bg-cover bg-center opacity-60 transition-opacity duration-500 hover:opacity-40"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />

            <div className="relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase mb-8">
                    Showreel 2024
                </h2>

                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <button className="group relative flex items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 transition-all duration-300 mx-auto">
                            <Play className="text-white fill-white ml-2 group-hover:scale-110 transition-transform duration-300" size={32} />
                            <span className="absolute -bottom-10 text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                Play Video
                            </span>
                        </button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-4xl bg-black border-none p-0 overflow-hidden">
                        <div className="aspect-video w-full">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                                title="Showreel"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full"
                            ></iframe>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </SectionWrapper>
    )
}
