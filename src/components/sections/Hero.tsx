"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowDown } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLHeadingElement>(null)
    const bgRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Background Parallax
            gsap.to(bgRef.current, {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true,
                },
            })

            // Text Reveal Animation
            const tl = gsap.timeline()

            tl.from(".hero-text-line", {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.5,
            })
                .from(".hero-cta", {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power2.out",
                }, "-=0.5")

        }, containerRef)

        return () => ctx.revert()
    }, [])

    const scrollToAbout = () => {
        const aboutSection = document.getElementById("about")
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" })
        }
    }

    const scrollToContact = () => {
        const contactSection = document.getElementById("contact")
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image/Video */}
            <div
                ref={bgRef}
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1503023345313-0f7136ade9af?q=80&w=2670&auto=format&fit=crop')", // Cinematic dark moody background
                    filter: "brightness(0.6)"
                }}
            />

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80 z-0 pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 ref={textRef} className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter text-white uppercase mb-6 overflow-hidden">
                    <div className="hero-text-line">Ankith</div>
                    <div className="hero-text-line text-primary/90">Madhav</div>
                </h1>

                <p className="hero-text-line text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light tracking-wide italic">
                    "Man is genius when he is dreaming."
                </p>

                <div className="hero-cta flex flex-col md:flex-row gap-4 justify-center items-center">
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={scrollToContact}
                        className="rounded-full px-8 text-base font-semibold min-w-[160px] border-white/30 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm"
                    >
                        Contact Me
                    </Button>
                </div>
            </div>

            {/* Scroll Down Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={scrollToAbout}>
                <ArrowDown className="text-white/50 hover:text-white transition-colors" size={32} />
            </div>
        </section>
    )
}
