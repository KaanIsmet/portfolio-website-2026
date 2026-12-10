import { Link } from "react-router-dom"
import resume from "../assets/Kaan Okul.pdf"

const navActionClass =
    "inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-bold tracking-wide text-white/90 transition-all duration-200 hover:border-accent hover:text-accent"

export default function Navbar() {
    return (
        <nav>
            <div className="w-full my-5 px-6 py-8 sm:px-12">
                <div className="flex flex-row items-center justify-between gap-6">
                    <Link to="/" className="flex items-center space-x-3">
                        <span
                            className="block size-8 shrink-0 rounded-lg bg-accent"
                            aria-hidden="true"
                        />
                        <span className="text-2xl font-bold transition-colors duration-200 hover:text-accent">
                            Kaan Ismet Okul
                        </span>
                    </Link>

                    <div className="flex flex-row items-center gap-3">
                        <a
                            href="https://www.linkedin.com/in/kaan-okul/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={navActionClass}
                        >
                            LinkedIn
                            <span aria-hidden="true">↗</span>
                        </a>
                        <a
                            href={resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={navActionClass}
                        >
                            Resume
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}
