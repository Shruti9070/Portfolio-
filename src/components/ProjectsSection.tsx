import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-featured e-commerce app with authentication, shopping cart, Stripe payment integration, and admin dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    github: "https://github.com/Shruti9070/mern-stack",
    demo: "https://mern-stack-demo.vercel.app/",
  },
  {
    title: "Movie Streaming Web App",
    description:
      "A movie browsing app built with React and Redux, powered by the TMDB API with optimized API performance.",
    tech: ["React", "Redux", "TMDB API", "CSS"],
    github: "#",
    demo: "#",
  },
  {
    title: "Employee Leave Management",
    description:
      "Secure leave management system with role-based access control and an intuitive dashboard.",
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    github: "https://github.com/Shruti9070/employee-leave-management-system?tab=readme-ov-file",
    demo: "https://github.com/Shruti9070/employee-leave-management-system?tab=readme-ov-file",
  },
  {
    title: "Sales Data Analysis Dashboard",
    description:
      "Analyzed sales data with SQL and Excel, producing visualizations showing sales trends and product performance.",
    tech: ["SQL", "Excel", "Power BI", "Data Visualization"],
    github: "#",
    demo: "#",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding">
    <div className="container">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
        Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="glass-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-200"
          >
            <div>
              <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {p.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={p.github}
                className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Github size={16} />
                GitHub
              </a>
              <a
                href={p.demo}
                className="inline-flex items-center gap-1.5 text-sm text-secondary hover:brightness-110 transition-all duration-200"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
