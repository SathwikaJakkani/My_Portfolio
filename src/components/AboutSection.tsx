const AboutSection = () => {
  const skills = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React.js",
    "Vue.js",
    "Node.js",
    "Express.js",
    "Python",
    "C++",
    "MongoDB",
    "MySQL",
    "HTML & CSS",
    "Git",
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="section-heading whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Hello! I'm Sathwika, a motivated IT graduate from BVRIT Hyderabad College of Engineering 
              with hands-on experience in full-stack development. My interest in web development started 
              during my college years, and I've been passionate about creating digital solutions ever since.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I recently completed a 3-month internship at{" "}
              <span className="text-primary">ARNVA</span>, where I worked with the Zen.aio technology team, 
              building features using React.js, Vue.js, Node.js, and integrating RESTful APIs. I also have 
              experience with MongoDB and MySQL databases.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I'm passionate about solving problems through code and continuously learning new technologies. 
              I specialize in Java Full Stack development and have a strong foundation in Data Structures 
              & Algorithms.
            </p>

            <div className="pt-6">
              <p className="text-foreground font-medium mb-4">Technologies I work with:</p>
              <ul className="grid grid-cols-2 gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <span className="text-primary">▹</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative group">
            <div className="relative z-10">
              <div className="w-full aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border-2 border-primary/30 group-hover:border-primary/50 transition-all duration-300">
                <span className="text-7xl font-bold text-gradient">SJ</span>
              </div>
            </div>
            <div className="absolute inset-0 rounded-lg border-2 border-primary translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
