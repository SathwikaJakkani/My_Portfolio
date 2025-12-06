import { Mail, Phone, Linkedin, Github } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="container mx-auto max-w-2xl text-center">
        <p className="font-mono text-primary mb-4">
          <span className="text-primary">05.</span> What's Next?
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Get In Touch
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-lg mx-auto">
          I'm currently looking for new opportunities. Whether you have a question or just want to 
          say hi, I'll try my best to get back to you!
        </p>

        <a
          href="mailto:sathwikajakkani27@gmail.com"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 glow-effect mb-12"
        >
          <Mail size={20} />
          Say Hello
        </a>

        <div className="flex justify-center gap-6 mt-8">
          <a
            href="mailto:sathwikajakkani27@gmail.com"
            className="social-icon"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="tel:+919618049537"
            className="social-icon"
            aria-label="Phone"
          >
            <Phone size={20} />
          </a>
          <a
            href="https://github.com/SathwikaJakkani"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/sathwika-jakkani-a43365259/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
