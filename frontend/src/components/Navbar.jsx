import { Link } from "react-router-dom"
import resume from "../assets/Kaan Okul.pdf"

const navActionClass =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-bold tracking-wide text-white/90 transition-all duration-200 hover:border-accent hover:text-accent sm:px-5"

export default function Navbar() {
    return (
        <nav className="w-full pt-[env(safe-area-inset-top)]">
            <div className="w-full px-4 py-4 sm:my-5 sm:px-12 sm:py-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <Link to="/" className="flex min-w-0 items-center gap-3">
                        <span
                            className="block size-8 shrink-0 rounded-lg bg-accent"
                            aria-hidden="true"
                        />
                        <span className="truncate text-xl font-bold transition-colors duration-200 hover:text-accent sm:text-2xl">
                            Kaan Ismet Okul
                        </span>
                    </Link>

                    <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-row sm:items-center">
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
