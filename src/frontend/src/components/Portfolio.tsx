import ProjectCard from './ProjectCard';

const projects = [
  {
    id: 1,
    title: 'Minimal Commerce',
    description: 'E-commerce platform redesign focused on user experience and conversion optimization',
    image: '/assets/generated/portfolio-1.dim_800x600.png',
    category: 'Web Design',
  },
  {
    id: 2,
    title: 'Brand Identity',
    description: 'Complete brand identity system for a sustainable fashion startup',
    image: '/assets/generated/portfolio-2.dim_800x600.png',
    category: 'Branding',
  },
  {
    id: 3,
    title: 'Mobile Experience',
    description: 'Native mobile app design for a wellness and meditation platform',
    image: '/assets/generated/portfolio-3.dim_800x600.png',
    category: 'App Design',
  },
  {
    id: 4,
    title: 'Editorial Layout',
    description: 'Magazine layout and typography system for a contemporary art publication',
    image: '/assets/generated/portfolio-4.dim_800x600.png',
    category: 'Print Design',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-32 px-6 lg:px-12 bg-muted/30">
      <div className="container mx-auto">
        <div className="mb-20">
          <h2 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tighter mb-6">
            Selected Work
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl">
            A curated collection of our most impactful projects, where creativity meets strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
