import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="container mx-auto">
        {/* Fixed Social Links - Left Side */}
        <div className="hidden lg:flex fixed left-10 bottom-0 flex-col items-center gap-6 after:content-[''] after:w-px after:h-24 after:bg-muted-foreground">
          <a
            href="https://github.com/SathwikaJakkani"
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/sathwika-jakkani-a43365259/"
            target="_blank"
            rel="noopener noreferrer"
            className="link-hover"
          >
            <Linkedin size={20} />
          </a>
        </div>

        {/* Fixed Email - Right Side */}
        <div className="hidden lg:flex fixed right-10 bottom-0 flex-col items-center gap-6 after:content-[''] after:w-px after:h-24 after:bg-muted-foreground">
          <a
            href="mailto:sathwikajakkani27@gmail.com"
            className="link-hover font-mono text-sm tracking-widest"
            style={{ writingMode: "vertical-rl" }}
          >
            sathwikajakkani27@gmail.com
          </a>
        </div>

        {/* Footer Content */}
        <div className="text-center">
          <p className="font-mono text-muted-foreground text-sm">
            Designed & Built by Sathwika Jakkani
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
