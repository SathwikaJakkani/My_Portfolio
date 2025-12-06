const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-secondary/20">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="section-heading whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">02.</span>
            Experience
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-1/2" />

          {/* Experience Item */}
          <div className="relative pl-8 md:pl-0 md:grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Date */}
            <div className="hidden md:flex justify-end pr-8">
              <div className="text-right">
                <span className="font-mono text-primary text-sm">Mar 2025 - June 2025</span>
              </div>
            </div>

            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full transform -translate-x-1/2 top-2 md:top-1/2 md:-translate-y-1/2 z-10" />

            {/* Right side - Content */}
            <div className="glass-card p-6">
              <div className="md:hidden font-mono text-primary text-sm mb-2">
                Mar 2025 - June 2025
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-1">
                Front-End Intern
              </h3>
              <p className="text-primary font-medium mb-4">
                ARNVA - IT Services and IT Consulting
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="text-primary mt-1">▹</span>
                  <span>Completed a 3-month internship focusing on frontend development within the Zen.aio technology team.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">▹</span>
                  <span>Worked with React.js, Vue.js, Node.js, Express.js, and integrated RESTful APIs.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">▹</span>
                  <span>Contributed to both internal and client-based projects.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary mt-1">▹</span>
                  <span>Assisted with MongoDB and MySQL databases, participated in code reviews, and maintained Git version control.</span>
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 mt-4">
                {["React.js", "Vue.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Git"].map((tech) => (
                  <span key={tech} className="skill-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
