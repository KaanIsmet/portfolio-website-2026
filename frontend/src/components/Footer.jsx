
import GithubLogo from '../assets/GithubLogo.svg'
import LinkedinLogo from '../assets/LinkedinLogo.svg'

const socialClass =
    "inline-flex items-center justify-center rounded-lg border border-white/20 p-3 transition-all duration-200 hover:border-accent hover:bg-accent/10"

export default function Footer() {
    return (
        <footer className="w-full my-5 px-6 py-8 sm:px-12">
            <div className="flex flex-row items-center justify-between gap-6 border-t border-white/10 pt-8">
                <div className="flex flex-col items-start justify-center text-left">
                    <p className="text-2xl font-bold text-accent">FIND ME ONLINE</p>
                    <h1 className="text-4xl font-bold">Kaan I. Okul</h1>
                    <div className="text-lg">© 2025 Kaan Okul · Full-Stack Engineer · Newark, NJ</div>
                </div>
                <div className="flex flex-row items-center gap-3">
                    <a
                        href="https://github.com/KaanIsmet"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={socialClass}
                        aria-label="GitHub"
                    >
                        <img src={GithubLogo} alt="" className="size-8" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/kaan-okul/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={socialClass}
                        aria-label="LinkedIn"
                    >
                        <img src={LinkedinLogo} alt="" className="size-8" />
                    </a>
                </div>
            </div>
        </footer>
    )
}
