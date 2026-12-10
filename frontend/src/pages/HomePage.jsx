import BackgroundCard from '../components/BackgroundCard';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="w-full my-5 px-6 py-8 sm:px-12 flex flex-row items-start justify-between gap-10">
      <div className="flex flex-col items-start justify-center">
        <p className="text-2xl font-bold text-accent">SOFTWARE DEVELOPER • NEWARK, NJ</p>
        <h2 className="text-4xl font-bold">Hello my name is</h2>
        <h1 className="text-6xl font-bold">Kaan Ismet Okul</h1>
        <p className="text-2xl font-bold">Nice to meet you.</p>
        <p className="text-2xl w-1/2">I'm a software developer based in Newark, NJ. I build full-stack applications and APIs, and evaluate AI-generated code for correctness.</p>
        <Link
          to="/about"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold tracking-wide text-background transition-all duration-200 hover:brightness-110"
        >
          About Me
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <BackgroundCard/>
      
    </div>
  )
}