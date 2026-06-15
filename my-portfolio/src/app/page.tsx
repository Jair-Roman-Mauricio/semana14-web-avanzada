import Link from 'next/link';
import { projects, personalInfo } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="text-center mb-20 max-md:min-h-[calc(100dvh-10rem)] max-md:flex max-md:flex-col max-md:justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={personalInfo.avatar}
          alt={personalInfo.name}
          width={128}
          height={128}
          className="rounded-full object-cover mx-auto mb-6"
          fetchPriority="high"
          decoding="sync"
        />
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          {personalInfo.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-4">
          {personalInfo.title}
        </p>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          {personalInfo.description}
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/projects"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Ver Proyectos
          </Link>
          <Link
            href="/about"
            className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
          >
            Sobre Mí
          </Link>
        </div>
      </section>

      <section
        aria-label="Proyectos destacados"
        className="[content-visibility:auto] [contain-intrinsic-size:0_600px]"
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Proyectos Destacados
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} hideImage />
          ))}
        </div>
      </section>
    </div>
  );
}
