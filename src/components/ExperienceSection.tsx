const experiences = [
  {
    role: "ServiceNow Developer",
    company: "TechSnitch Private Limited",
    description:
      "Automated ITSM workflows using ServiceNow Flow Designer and scripting.",
  },
  {
    role: "Web Development Intern",
    company: "OctoDo Solution Pvt Ltd",
    description:
      "Worked on WordPress development and SEO optimization.",
  },
];

const certifications = [
  "AWS Academy Cloud Foundations",
  "Intel Unnati Artificial Intelligence Program",
  "AR/VR Workshop",
];

const education = [
  { degree: "MCA", institution: "Christ University Delhi NCR" },
  { degree: "BCA", institution: "St. Columba's College" },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding">
    <div className="container max-w-3xl mx-auto">
      {/* Experience */}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
        Experience
      </h2>
      <div className="relative border-l-2 border-border pl-8 mb-20 space-y-10">
        {experiences.map((e) => (
          <div key={e.role} className="relative">
            <span className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background" />
            <h3 className="font-display font-semibold text-foreground">
              {e.role}
            </h3>
            <p className="text-primary text-sm mb-1">{e.company}</p>
            <p className="text-muted-foreground text-sm">{e.description}</p>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-8">
        Certifications
      </h2>
      <div className="flex flex-wrap justify-center gap-3 mb-20">
        {certifications.map((c) => (
          <span
            key={c}
            className="glass-card px-4 py-2 text-sm text-foreground"
          >
            {c}
          </span>
        ))}
      </div>

      {/* Education */}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
        Education
      </h2>
      <div className="relative border-l-2 border-border pl-8 space-y-10">
        {education.map((e) => (
          <div key={e.degree} className="relative">
            <span className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-background" />
            <h3 className="font-display font-semibold text-foreground">
              {e.degree}
            </h3>
            <p className="text-muted-foreground text-sm">{e.institution}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
