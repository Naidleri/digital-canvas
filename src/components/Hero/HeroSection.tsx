import { ArrowUpRight, GraduationCap, Mail, MapPin, Trophy } from 'lucide-react';

const highlights = [
  {
    icon: Trophy,
    title: '2nd place',
    detail: 'MQTT UI/UX Competition',
    color: 'text-amber-400',
  },
  {
    icon: GraduationCap,
    title: 'GPA 3.85 / 4.00',
    detail: 'Information Technology, University of Jember',
    color: 'text-blue-400',
  },
];

const technologies = ['Flutter', 'Laravel', 'React', 'Kotlin', 'Firebase'];

const HeroSection = () => (
  <section className="relative overflow-hidden rounded-t-4xl bg-zinc-950 text-white">
    <div className="pointer-events-none absolute -right-36 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

    <div className="relative mx-auto grid min-h-[78vh] max-w-6xl items-center gap-12 px-6 py-24 text-left md:grid-cols-[1.2fr_0.8fr] md:gap-16">
      <div>
        <div className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span>Jember, Indonesia</span>
        </div>

        <p className="mb-3 text-lg font-medium text-blue-400">Hi, I’m</p>
        <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Haris Firman
          <span className="block text-zinc-400">Ardiansyah</span>
        </h1>
        <p className="mt-6 text-xl font-medium text-zinc-200">
          Mobile &amp; web developer
        </p>
        <p className="mt-4 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
          I study Information Technology at the University of Jember and build
          mobile and web apps with Flutter, Laravel, and React.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >
            View projects
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="#footer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-5 py-3 font-semibold text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Get in touch
          </a>
        </div>
      </div>

      <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 sm:p-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          A few highlights
        </h2>

        <div className="mt-6 space-y-3">
          {highlights.map(({ icon: Icon, title, detail, color }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-white/5 bg-zinc-900/70 p-4 transition-colors hover:border-white/15 hover:bg-zinc-900"
            >
              <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} aria-hidden="true" />
              <div>
                <p className="font-semibold text-zinc-100">{title}</p>
                <p className="mt-1 text-sm leading-6 text-zinc-400">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-white/10 pt-6">
          <p className="mb-3 text-sm font-medium text-zinc-400">Tools I use</p>
          <div className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-zinc-700 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-blue-400/60 hover:text-white"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  </section>
);

export default HeroSection;
