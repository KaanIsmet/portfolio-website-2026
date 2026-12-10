import Card from './Card';
import Python from '../assets/Python.svg';
import JavaScript from '../assets/JavaScript.svg';
import ReactLogo from '../assets/React.svg';
import Postman from '../assets/Postman.svg';
import Figma from '../assets/Figma.svg';
import TailwindCSS from '../assets/TailwindCSS.svg';
import Docker from '../assets/Docker.svg';
import FastAPI from '../assets/Fastapi.svg';
import PostgreSQL from '../assets/Postgresql.svg';
import Cloudflare from '../assets/Cloudflare.svg';

const techs = [
    { name: 'Python', src: Python },
    { name: 'JavaScript', src: JavaScript },
    { name: 'React', src: ReactLogo },
    { name: 'FastAPI', src: FastAPI },
    { name: 'PostgreSQL', src: PostgreSQL },
    { name: 'Postman', src: Postman },
    { name: 'Figma', src: Figma },
    { name: 'Tailwind CSS', src: TailwindCSS },
    { name: 'Docker', src: Docker },
    { name: 'Cloudflare', src: Cloudflare },
];

function TechCard({ name, src }) {
    return (
        <Card className="flex w-full flex-col items-center justify-center gap-3 py-5 px-4 transition-colors duration-200 hover:outline-accent">
            <img src={src} alt="" className="size-10" />
            <p className="text-sm font-semibold text-white/90">{name}</p>
        </Card>
    );
}

export default function Technologies() {
    return (
        <div className="grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {techs.map((tech) => (
                <TechCard key={tech.name} name={tech.name} src={tech.src} />
            ))}
        </div>
    );
}
