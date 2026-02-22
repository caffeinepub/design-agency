interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden bg-card mb-6 aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <div className="space-y-3">
        <p className="text-sm font-bold tracking-widest uppercase text-accent">
          {project.category}
        </p>
        <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {project.description}
        </p>
      </div>
    </article>
  );
}
