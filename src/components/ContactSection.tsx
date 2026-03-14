import { Mail, Phone, Linkedin, Github } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "sm9070355@gmail.com",
    href: "mailto:sm9070355@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7061605946",
    href: "tel:+917061605946",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/shrutipriya01/",
    href: "https://www.linkedin.com/in/shrutipriya01/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "https://github.com/Shruti9070",
    href: "https://github.com/Shruti9070",
  },
];

const ContactSection = () => (
  <section id="contact" className="section-padding">
    <div className="container max-w-2xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
        Get In Touch
      </h2>
      <p className="text-muted-foreground mb-12">
        Feel free to reach out for collaborations or opportunities.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className="glass-card p-5 flex items-center gap-4 hover:-translate-y-1 transition-transform duration-200"
          >
            <c.icon size={20} className="text-primary shrink-0" />
            <div className="text-left">
              <p className="text-xs text-muted-foreground">{c.label}</p>
              <p className="text-sm text-foreground">{c.value}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
