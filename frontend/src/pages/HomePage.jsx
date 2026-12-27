import BackgroundCard from '../components/BackgroundCard';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-stretch justify-between gap-8 px-4 py-6 sm:px-12 sm:py-8 lg:my-5 lg:flex-row lg:items-start lg:gap-10">
      <div className="flex min-w-0 flex-1 flex-col items-start justify-center">
        <p className="text-sm font-bold tracking-wide text-accent sm:text-xl lg:text-2xl">SOFTWARE DEVELOPER • NEWARK, NJ</p>
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">Hello my name is</h2>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Kaan Ismet Okul</h1>
        <p className="text-xl font-bold sm:text-2xl">Nice to meet you.</p>
        <p className="mt-2 w-full max-w-xl text-base leading-relaxed sm:text-xl lg:w-1/2 lg:max-w-none lg:text-2xl">I'm a software developer based in Newark, NJ. I build full-stack applications and APIs, and evaluate AI-generated code for correctness.</p>
        <Link
          to="/about"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold tracking-wide text-background transition-all duration-200 hover:brightness-110"
        >
          About Me
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <BackgroundCard className="w-full lg:w-auto" />
    </div>
  )
}