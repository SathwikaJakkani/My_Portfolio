import { Github, ExternalLink } from "lucide-react";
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
      image: fundraiserImg,
    },
    {
      title: "Zero-Day Attack Detection",
      description:
        "A cybersecurity system designed to detect unknown threats by generating synthetic attack data using GANs and enhancing detection accuracy.",
      tech: ["Python", "GANs", "Machine Learning", "Deep Learning"],
      github: "https://github.com/SathwikaJakkani/GANS_MajorProject",
      image: securityImg,
    },
    {
      title: "Stock Price Prediction",
      description:
        "A forecasting tool that predicts future stock prices based on historical trends using ML algorithms like ARIMA and LSTM models.",
      tech: ["Python", "ARIMA", "LSTM", "Streamlit"],
      image: stocksImg,
    },
    {
      title: "React News Project",
      description:
        "A news aggregation application built with React.js that fetches and displays news articles from various sources.",
      tech: ["JavaScript", "React.js", "API Integration"],
      github: "https://github.com/SathwikaJakkani/React_NEWSproject",
      image: newsImg,
    },
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects I've built, ranging from web applications to machine learning systems
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,107,107,0.15)] hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Floating Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-background/90 backdrop-blur-sm rounded-full text-foreground hover:text-primary hover:bg-background transition-colors duration-300 shadow-lg"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono bg-primary/10 text-primary rounded-full border border-primary/20 hover:bg-primary/20 transition-colors duration-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
