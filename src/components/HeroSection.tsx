import { ArrowDown, FolderOpen, Mail } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      <div className="absolute inset-0 glow-indigo" />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p className="text-primary font-body text-sm tracking-widest uppercase mb-4 fade-in-up">
          Hello, I'm
        </p>
        <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground mb-4 fade-in-up stagger-1">
          Shruti Priya
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-body mb-8 fade-in-up stagger-2">
          Full Stack Developer | AI & Data Enthusiast
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 fade-in-up stagger-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:brightness-110 transition-all duration-200"
          >
            <FolderOpen size={16} />
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-muted transition-all duration-200"
          >
            <Mail size={16} />
            Contact
          </a>
        </div>
        <a
          href="#about"
          className="inline-block mt-16 text-muted-foreground hover:text-foreground transition-colors animate-bounce"
        >
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
