"use client"

import { useState } from "react"
import { SectionWrapper } from "@/components/layout/SectionWrapper"
import Image from "next/image"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { ZoomIn } from "lucide-react"

const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop", aspect: "portrait" },
    { id: 2, src: "https://images.unsplash.com/photo-1507676184212-d037095485c9?q=80&w=2669&auto=format&fit=crop", aspect: "landscape" },
    { id: 3, src: "https://images.unsplash.com/photo-1596727147705-54a7156f0ae4?q=80&w=2670&auto=format&fit=crop", aspect: "landscape" },
    { id: 4, src: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop", aspect: "portrait" },
    { id: 5, src: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2670&auto=format&fit=crop", aspect: "landscape" },
    { id: 6, src: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop", aspect: "square" },
    { id: 7, src: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=2670&auto=format&fit=crop", aspect: "portrait" },
    { id: 8, src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop", aspect: "portrait" },
]

export function Gallery() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null)

    return (
        <SectionWrapper id="gallery" className="bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center uppercase tracking-widest">Gallery</h2>

                <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 mb-12">
                    {galleryImages.map((image) => (
                        <Dialog key={image.id}>
                            <DialogTrigger asChild>
                                <div className="relative group break-inside-avoid overflow-hidden rounded-lg cursor-zoom-in mb-4">
                                    <Image
                                        src={image.src}
                                        alt="Gallery Item"
                                        width={800}
                                        height={image.aspect === "portrait" ? 1000 : 600}
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                        <ZoomIn className="text-white w-10 h-10" />
                                    </div>
                                </div>
                            </DialogTrigger>
                            <DialogContent className="max-w-5xl bg-transparent border-none p-0 shadow-none overflow-hidden flex items-center justify-center">
                                <div className="relative w-full h-[80vh]">
                                    <Image
                                        src={image.src}
                                        alt="Full View"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>

                <div className="flex justify-center">
                    <button className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white transition-all uppercase tracking-widest text-sm font-bold">
                        Show More
                    </button>
                </div>
            </div>
        </SectionWrapper>
    )
}
