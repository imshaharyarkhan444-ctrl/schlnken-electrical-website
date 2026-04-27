import { ArrowRight, MapPin, Calendar, Tag } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import type { Page } from '../App';

interface ProjectsPageProps {
  navigateTo: (page: Page) => void;
}

interface Project {
  image: string;
  alt: string;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, isInView } = useInView();

  return (
    <div
      ref={ref}
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-100 transition-all duration-500 ${
        isInView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.alt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {project.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-amber-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{project.description}</p>
        <div className="flex items-center gap-4 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5" />
            {project.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {project.year}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage({ navigateTo }: ProjectsPageProps) {
  const projects: Project[] = [
    {
      image: 'images/project-residential.jpg',
      alt: 'Completed residential electrical installation with modern LED lighting',
      title: 'Modern Villa - Complete Electrical Fit-Out',
      category: 'Residential',
      location: 'Wiener Neustadt',
      year: '2024',
      description: 'Full electrical installation for a newly built family villa, including LED lighting design, underfloor heating controls, and smart home integration.',
    },
    {
      image: 'images/solar.jpg',
      alt: 'Rooftop solar panel installation on residential property',
      title: '12kWp Solar Installation',
      category: 'Photovoltaic',
      location: 'Mattersburg',
      year: '2024',
      description: 'Design and installation of a 12kWp rooftop photovoltaic system with battery storage, reducing household energy costs by up to 70%.',
    },
    {
      image: 'images/project-commercial.jpg',
      alt: 'Commercial office building electrical installation',
      title: 'Office Complex Electrical Upgrade',
      category: 'Commercial',
      location: 'Eisenstadt',
      year: '2023',
      description: 'Major electrical system upgrade for a 2,000m2 office complex, including new distribution boards, LED lighting retrofit, and network cabling.',
    },
    {
      image: 'images/smart-home.jpg',
      alt: 'Smart home automation system installation',
      title: 'Smart Home Retrofit',
      category: 'Smart Home',
      location: 'Bad Sauerbrunn',
      year: '2024',
      description: 'Complete smart home automation retrofit for a family residence, including intelligent lighting, climate control, and security system integration.',
    },
    {
      image: 'images/electrical-panel.jpg',
      alt: 'Industrial electrical panel installation',
      title: 'Industrial Panel Installation',
      category: 'Commercial',
      location: 'Neunkirchen',
      year: '2023',
      description: 'Design and installation of a custom industrial control panel for a manufacturing facility, including motor controls and safety systems.',
    },
    {
      image: 'images/hero.jpg',
      alt: 'Residential electrical renovation project',
      title: 'Heritage Building Rewire',
      category: 'Residential',
      location: 'Sopron (AT border)',
      year: '2023',
      description: 'Careful rewiring of a protected heritage building, preserving the original architecture while bringing electrical systems up to modern safety standards.',
    },
  ];

  const categories = ['All', 'Residential', 'Photovoltaic', 'Commercial', 'Smart Home'];

  return (
    <>
      {/* Page Header */}
      <section className="pt-28 pb-16 bg-gradient-to-b from-blue-950 to-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider animate-fade-in">
            Our Work
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-3 mb-4 animate-fade-in-up animation-delay-100">
            Featured Projects
          </h1>
          <p className="text-blue-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            A selection of our recent electrical installations, solar projects, and smart home solutions across Burgenland and beyond.
          </p>
        </div>
      </section>

      {/* Category Tags */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 justify-center">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  i === 0
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-amber-500 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Have a Project in Mind?</h2>
          <p className="text-amber-100 mb-8 max-w-xl mx-auto">
            We would love to discuss your next electrical project. Contact us for a free consultation and quote.
          </p>
          <button
            onClick={() => navigateTo('contact')}
            className="group inline-flex items-center gap-2 bg-white text-amber-600 hover:bg-blue-900 hover:text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-2xl"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </>
  );
}
