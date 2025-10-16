import { Card } from "@/components/ui/card";
import { Github, Linkedin, Mail } from "lucide-react";

const Team = () => {
  const team = [
    {
      name: "Dr. Alex Rivera",
      role: "ML Engineer & Medical AI Specialist",
      expertise: "CNN Architecture, Medical Imaging",
      bio: "PhD in Computer Vision, 5 years in healthcare AI",
    },
    {
      name: "Sarah Chen",
      role: "Data Scientist",
      expertise: "Clinical Data Analysis, Feature Engineering",
      bio: "Former biostatistician, expert in medical data",
    },
    {
      name: "Michael Torres",
      role: "Full-Stack Developer",
      expertise: "Backend Systems, API Design",
      bio: "Healthcare tech veteran, HIPAA compliance expert",
    },
    {
      name: "Dr. Emily Zhang",
      role: "Clinical Advisor",
      expertise: "Nephrology, Medical Validation",
      bio: "Board-certified nephrologist, research focus on CKD",
    },
  ];

  return (
    <section id="team" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            Meet the Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Built by Experts
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A multidisciplinary team combining AI expertise, medical knowledge,
            and engineering excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {team.map((member, index) => (
            <Card
              key={index}
              className="p-6 text-center hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Avatar placeholder */}
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-1">
                {member.name}
              </h3>
              <div className="text-sm font-semibold text-primary mb-2">
                {member.role}
              </div>
              <div className="text-xs text-muted-foreground mb-3">
                {member.expertise}
              </div>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                {member.bio}
              </p>

              {/* Social links */}
              <div className="flex justify-center gap-2">
                <button className="p-2 rounded-lg hover:bg-primary/10 transition-colors group/btn">
                  <Github className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                </button>
                <button className="p-2 rounded-lg hover:bg-primary/10 transition-colors group/btn">
                  <Linkedin className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                </button>
                <button className="p-2 rounded-lg hover:bg-primary/10 transition-colors group/btn">
                  <Mail className="w-4 h-4 text-muted-foreground group-hover/btn:text-primary transition-colors" />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Hackathon journey */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <h3 className="text-2xl font-bold text-center text-foreground mb-6">
              Our Hackathon Journey
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Day 1: Ideation & Research
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Identified kidney disease as critical problem, reviewed
                    medical literature, defined technical approach
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Day 2-3: Model Development
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Built custom CNN from scratch, developed preprocessing
                    pipeline, integrated Grad-CAM
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    Day 4-5: Integration & Testing
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Clinical data fusion, extensive validation, demo platform
                    deployment
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Team;
