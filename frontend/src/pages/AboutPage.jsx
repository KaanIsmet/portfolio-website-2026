import BackgroundCard from '../components/BackgroundCard';
import Technologies from '../components/Technologies';
export default function AboutPage() { 
    return (
        <>
        <div className="mx-auto flex w-full max-w-7xl flex-col items-stretch justify-between gap-8 px-4 py-6 sm:px-12 sm:py-8 lg:my-5 lg:flex-row lg:items-start lg:gap-10">
            <div className="flex min-w-0 max-w-2xl flex-1 flex-col items-start justify-center gap-4">
                <p className="text-sm font-bold tracking-wide text-accent sm:text-xl lg:text-2xl">SOFTWARE DEVELOPER • NEWARK, NJ</p>
                <h2 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">About Me</h2>
                <div className="flex flex-col gap-4 text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
                    <p>
                        I'm a software developer based in Newark, NJ. I build
                        full-stack applications and APIs, and evaluate
                        AI-generated code for correctness.
                    </p>
                    <p>
                        I graduated from NJIT with a B.S. in Computer Science
                        and I'm currently pursuing an M.S. in Artificial
                        Intelligence, expected in May 2027. My work sits at the
                        intersection of practical software and applied AI.
                    </p>
                    <p>
                        I've built software at Energy Mashup Lab and evaluated
                        AI-generated code as an AI Product Evaluator at
                        Handshake AI. I care about clean code, practical
                        solutions, and projects with real impact.
                    </p>
                </div>
            </div>
            <BackgroundCard className="w-full lg:w-auto" />
        </div>
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 px-4 py-6 sm:gap-8 sm:px-12 sm:py-8 lg:my-5">
            <div className="flex flex-col items-center gap-1 text-center">
                <p className="text-base font-bold tracking-[0.18em] text-accent sm:text-2xl">
                    TECH STACK
                </p>
                <h2 className="text-2xl font-bold sm:text-3xl">Tools I work with</h2>
            </div>
            <Technologies />
        </div>
        </>
    );
}