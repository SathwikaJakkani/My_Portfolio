import { GraduationCap, Award } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      institution: "BVRIT Hyderabad College of Engineering for Women",
      degree: "Bachelor of Technology in Information Technology",
      year: "2025",
      grade: "8.15 CGPA",
    },
    {
      institution: "Government Polytechnic for Women",
      degree: "Diploma in Civil Engineering",
      year: "2022",
      grade: "9.8 CGPA",
    },
    {
      institution: "Little Genius High School",
      degree: "Secondary Education",
      year: "2019",
      grade: "9.8 GPA",
    },
  ];

  const certifications = [
    "30 Days Masterclass on Database Management System - PanEtech Learning",
    "Cyber Security Fundamentals - IBM Skill Build",
  ];

  return (
    <section id="education" className="py-24 px-6 bg-secondary/20">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="section-heading whitespace-nowrap">
            <span className="text-primary font-mono text-xl mr-2">04.</span>
            Education
          </h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </div>

        <div className="space-y-6 mb-16">
          {education.map((edu, index) => (
            <div key={index} className="glass-card p-6 flex gap-4 group hover:border-primary/50 transition-all duration-300">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <GraduationCap className="text-primary" size={24} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-primary text-sm">{edu.year}</span>
                    <p className="text-accent font-medium">{edu.grade}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Award className="text-primary" size={24} />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card p-4 border-l-2 border-l-primary hover:bg-secondary/50 transition-colors duration-300"
              >
                <p className="text-muted-foreground text-sm">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
