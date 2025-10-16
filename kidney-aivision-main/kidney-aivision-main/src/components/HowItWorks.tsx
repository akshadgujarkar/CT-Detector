import { Upload, Cpu, FileCheck, Download } from "lucide-react";
import { Card } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Medical Image",
      description:
        "Upload CT or Ultrasound scans directly to our secure platform. Supports DICOM and standard image formats.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Cpu,
      title: "AI Analysis",
      description:
        "Our custom CNN architecture automatically preprocesses and analyzes the image, detecting abnormalities with precision.",
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: FileCheck,
      title: "Interpretable Results",
      description:
        "Get detailed diagnostic insights with Grad-CAM visualizations showing exactly what the AI detected.",
      color: "from-teal-500 to-green-500",
    },
    {
      icon: Download,
      title: "Download Report",
      description:
        "Receive a comprehensive PDF report with findings, visualizations, and confidence scores for clinical review.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From image upload to actionable insights in seconds. Our streamlined
            workflow makes AI diagnostics accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="relative p-8 hover:shadow-xl transition-all duration-300 group cursor-pointer border-2 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg">
                {index + 1}
              </div>

              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} p-4 mb-6 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <step.icon className="w-full h-full text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>

              {/* Arrow connector (not on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    className="text-primary/40"
                  >
                    <path
                      d="M16 8L24 16L16 24M8 16H24"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Interactive demo prompt */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent/10 border border-accent/30">
            <span className="w-3 h-3 rounded-full bg-accent animate-pulse-glow" />
            <span className="text-accent font-medium">
              Ready to see it in action? Try our live demo below
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
