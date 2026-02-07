"use client"

import { useState } from "react"
import { SectionWrapper } from "@/components/layout/SectionWrapper"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Play } from "lucide-react"

const projects = [
    { id: 1, title: "The Last Horizon", role: "Commander Shepard", year: "2023", category: "Film", image: "https://images.unsplash.com/photo-1596727147705-54a7156f0ae4?q=80&w=2670&auto=format&fit=crop" },
    { id: 2, title: "Midnight Echoes", role: "Detective Miller", year: "2022", category: "TV", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop" },
    { id: 3, title: "Hamlet", role: "Hamlet", year: "2021", category: "Theatre", image: "https://images.unsplash.com/photo-1507676184212-d037095485c9?q=80&w=2669&auto=format&fit=crop" },
    { id: 4, title: "Neon Nights", role: "Antagonist", year: "2024", category: "Web Series", image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop" },
    { id: 5, title: "Redemption", role: "Lead", year: "2020", category: "Short Film", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=2670&auto=format&fit=crop" },
    { id: 6, title: "Waiting for Godot", role: "Estragon", year: "2019", category: "Theatre", image: "https://images.unsplash.com/photo-1460723237483-7a6dc9d0b212?q=80&w=2670&auto=format&fit=crop" },
]

const categories = ["All", "Film", "TV", "Theatre"]

export function Filmography() {
    const [filter, setFilter] = useState("All")

    const filteredProjects = projects.filter(project => filter === "All" || project.category === filter)

    return (
        <SectionWrapper id="filmography" className="min-h-screen bg-background text-foreground">
            <div className="container mx-auto px-4">

                {/* Featured Project Carousel UI */}
                <div className="mb-20">
                    <div className="flex justify-between items-end mb-8 border-b border-border pb-4">
                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Featured Project</h2>
                            <h3 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter">Verisign</h3>
                        </div>
                        <div className="text-right hidden md:block">
                            <p className="text-xl font-bold">01 / 29</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="relative aspect-video bg-muted rounded-lg overflow-hidden group cursor-pointer">
                            {/* Placeholder Video/Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop')" }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="fill-white text-white ml-1" />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between">
                            <div>
                                <div className="flex gap-8 mb-6 text-sm uppercase tracking-widest text-muted-foreground">
                                    <div>
                                        <span className="block font-bold text-foreground">Genre</span>
                                        Drama
                                    </div>
                                    <div>
                                        <span className="block font-bold text-foreground">Duration</span>
                                        01:06
                                    </div>
                                </div>

                                <p className="text-xl md:text-2xl font-serif italic leading-relaxed mb-6">
                                    "Register karo apne business ka .com <br />
                                    Ek naam ke kayi business ho sakte hain <br />
                                    Sirf .com deta hai aapke business ko <br />
                                    ek alag pehchaan .com abhi, pehchaan tabhi."
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <Button variant="outline" size="icon" className="rounded-full">
                                    <ArrowLeft className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="icon" className="rounded-full">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>


                <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center uppercase tracking-widest">Selected Works</h2>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            variant={filter === cat ? "default" : "outline"}
                            onClick={() => setFilter(cat)}
                            className="rounded-full px-6 min-w-[100px]"
                        >
                            {cat}
                        </Button>
                    ))}
                </div>

                {/* Project Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                key={project.id}
                                className="group relative h-[400px] overflow-hidden rounded-lg cursor-pointer bg-muted"
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url('${project.image}')` }}
                                />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-1">{project.category} • {project.year}</p>
                                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                    <p className="text-gray-300">As <span className="text-white font-medium">{project.role}</span></p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </SectionWrapper>
    )
}
