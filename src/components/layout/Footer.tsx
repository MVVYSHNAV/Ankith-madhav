import Link from "next/link"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-background border-t py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start gap-8">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-2xl font-bold uppercase tracking-widest">Ankith Madhav</h2>
                        <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                            <p>19 SA Street, UK</p>
                            <p>+91 99 99 99 9999</p>
                            <p>infogetintouch@gmail.com</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-6">
                            © 2025. All Rights Reserved to Ankith Madhav
                        </p>
                    </div>

                    <div className="flex flex-col space-y-2">
                        <h3 className="font-bold uppercase tracking-wider mb-2">Navigation</h3>
                        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
                        <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
                        <Link href="#filmography" className="text-muted-foreground hover:text-primary transition-colors">Career</Link>
                        <Link href="#filmography" className="text-muted-foreground hover:text-primary transition-colors">Filmography</Link>
                    </div>

                    <div className="flex space-x-6 self-center md:self-start">
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Instagram size={20} />
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Twitter size={20} />
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Facebook size={20} />
                        </Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                            <Youtube size={20} />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
