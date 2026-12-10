import BackgroundCard from '../components/BackgroundCard';
import Technologies from '../components/Technologies';
export default function AboutPage() { 
    return (
        <>
        <div className="w-full my-5 px-6 py-8 sm:px-12 flex flex-row items-start justify-between gap-10">
            <div className="flex flex-1 flex-col items-start justify-center gap-4 max-w-2xl">
                <p className="text-2xl font-bold text-accent">SOFTWARE DEVELOPER • NEWARK, NJ</p>
                <h2 className="text-7xl font-bold">About Me</h2>
                <div className="flex flex-col gap-4 text-xl leading-relaxed text-white/85">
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
            <BackgroundCard/>
        </div>
        <div className="w-full my-5 px-6 py-8 sm:px-12 flex flex-col items-center gap-8">
            <div className="flex flex-col items-center gap-1 text-center">
                <p className="text-2xl font-bold tracking-[0.18em] text-accent">
                    TECH STACK
                </p>
                <h2 className="text-3xl font-bold">Tools I work with</h2>
            </div>
            <Technologies />
        </div>
        </>
    );
}