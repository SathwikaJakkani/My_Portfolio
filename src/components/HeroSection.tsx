import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20">
      <div className="container mx-auto max-w-4xl">
        <p className="font-mono text-primary mb-4 animate-fade-up opacity-0" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
          Hi, my name is
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground mb-4 animate-fade-up opacity-0" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
          Sathwika Jakkani.
        </h1>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-muted-foreground mb-6 animate-fade-up opacity-0" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
          I build things for the web.
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mb-10 animate-fade-up opacity-0" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
          I'm a software developer specializing in building exceptional digital experiences. 
          Currently, I'm focused on full-stack development with expertise in React, Node.js, 
          and Machine Learning.
        </p>
        <div className="flex gap-4 animate-fade-up opacity-0" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
          <a
            href="/Final_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 glow-effect"
          >
            Resume
          </a>
          <a
            href="mailto:sathwikajakkani@gmail.com"
            className="px-8 py-4 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-all duration-300"
          >
            Say Hello
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
          <ArrowDown size={24} />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
