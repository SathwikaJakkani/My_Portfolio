import { Github, Folder } from "lucide-react";
import fundraiserImg from "@/assets/project-fundraiser.png";
import securityImg from "@/assets/project-security.png";
import stocksImg from "@/assets/project-stocks.png";
import newsImg from "@/assets/project-news.png";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Fundraisers Website",
      description:
        "A web platform that allows users to create fundraising campaigns for various causes. Features include campaign management, user authentication, and responsive design.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "CSS"],
      github: "https://github.com/SathwikaJakkani/FUNDRAISER",
      featured: true,
      image: fundraiserImg,
    },
    {
      title: "Zero-Day Attack Detection (GANs)",
      description:
        "A cybersecurity system designed to detect unknown threats by generating synthetic attack data using Generative Adversarial Networks (GANs) and enhancing detection accuracy with augmented datasets.",
      tech: ["Python", "GANs", "Machine Learning", "Deep Learning"],
      github: "https://github.com/SathwikaJakkani/GANS_MajorProject",
      featured: true,
      image: securityImg,
    },
    {
      title: "Stock Price Prediction System",
      description:
        "A forecasting tool that predicts future stock prices based on historical trends using ML algorithms like ARIMA and LSTM models.",
      tech: ["Python", "ARIMA", "LSTM", "Streamlit"],
      featured: true,
      image: stocksImg,
    },
    {
      title: "React News Project",
      description:
        "A news aggregation application built with React.js that fetches and displays news articles from various sources.",
      tech: ["JavaScript", "React.js", "API Integration"],
      github: "https://github.com/SathwikaJakkani/React_NEWSproject",
      featured: false,
      image: newsImg,
    },
  ];

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="section-heading whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">03.</span>
            Projects
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, index) => (
            <div
              key={project.title}
              className={`relative grid md:grid-cols-12 gap-4 items-center ${
                index % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              {/* Project Image */}
              <div
                className={`md:col-span-7 ${
                  index % 2 === 1 ? "md:col-start-6" : ""
                } relative group`}
              >
                <div className="aspect-video rounded-lg border border-border overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300" />
                </div>
              </div>

              {/* Project Content */}
              <div
                className={`md:col-span-6 ${
                  index % 2 === 1 ? "md:col-start-1 md:row-start-1" : "md:col-start-6"
                } relative z-10`}
              >
                <p className="font-mono text-primary text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-4">{project.title}</h3>
                <div className="glass-card p-6 mb-4">
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
                <ul
                  className={`flex flex-wrap gap-3 font-mono text-sm text-muted-foreground mb-4 ${
                    index % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className={`flex gap-4 ${index % 2 === 1 ? "md:justify-end" : ""}`}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-hover"
                    >
                      <Github size={22} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <>
            <h3 className="text-2xl font-bold text-foreground text-center mb-10">
              Other Noteworthy Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project) => (
                <div key={project.title} className="project-card group overflow-hidden">
                  <div className="aspect-video -mx-6 -mt-6 mb-4 overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <Folder size={32} className="text-primary" />
                    <div className="flex gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-hover"
                        >
                          <Github size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                  <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                    {project.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
