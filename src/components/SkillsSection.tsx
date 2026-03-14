const skillCategories = [
  {
    title: "Programming",
    skills: ["JavaScript", "Python", "Java", "C++", "PHP"],
  },
  {
    title: "Frontend",
    skills: ["React.js", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "Redux"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Analytics",
    skills: ["Excel", "SQL", "Data Visualization", "Power BI"],
  },
  {
    title: "Platforms & Tools",
    skills: ["ServiceNow", "WordPress", "Git", "GitHub", "Postman", "VS Code"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="section-padding">
    <div className="container">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
        Skills
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat) => (
          <div key={cat.title} className="glass-card p-6">
            <h3 className="font-display font-semibold text-foreground mb-4 text-lg">
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground border border-border"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
