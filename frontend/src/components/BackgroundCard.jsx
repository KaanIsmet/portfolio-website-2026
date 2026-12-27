import Card from './Card';

function SectionLabel({ children }) {
    return (
        <p className="text-xs font-bold tracking-[0.18em] text-accent">
            {children}
        </p>
    );
}

function Entry({ title, org, meta }) {
    return (
        <div className="flex flex-col gap-0.5">
            <p className="font-semibold text-white">{title}</p>
            {org ? <p className="text-sm text-white/75">{org}</p> : null}
            {meta ? <p className="text-sm text-white/50">{meta}</p> : null}
        </div>
    );
}

export default function BackgroundCard({ children, className = "" }) {
    return (
        <Card
            className={`w-full max-w-none bg-[#222A28] opacity-100 outline-white/15 lg:max-w-md lg:shrink-0 ${className}`.trim()}
        >
            {children}
            <div className="flex flex-col gap-6">
                <header className="flex flex-col gap-1 border-b border-white/10 pb-4">
                    <SectionLabel>BACKGROUND</SectionLabel>
                    <h2 className="text-2xl font-bold text-white">
                        Education & experience
                    </h2>
                </header>

                <section className="flex flex-col gap-4 border-b border-white/10 pb-6">
                    <SectionLabel>Education</SectionLabel>
                    <Entry
                        title="M.S. in Artificial Intelligence"
                        org="New Jersey Institute of Technology"
                        meta="Expected Graduation: May 2027"
                    />
                    <Entry
                        title="B.S. in Computer Science"
                        org="New Jersey Institute of Technology"
                        meta="Graduated: May 2024"
                    />
                    <p className="text-sm leading-relaxed text-white/50">
                        Relevant courses: AI, Machine Learning, Deep Learning,
                        Computer Vision, Natural Language Processing
                    </p>
                </section>

                <section className="flex flex-col gap-4">
                    <SectionLabel>Experience</SectionLabel>
                    <Entry
                        title="AI Product Evaluator"
                        org="Handshake AI"
                    />
                    <Entry
                        title="Software Developer"
                        org="Energy Mashup Lab"
                    />
                </section>
            </div>
        </Card>
    );
}