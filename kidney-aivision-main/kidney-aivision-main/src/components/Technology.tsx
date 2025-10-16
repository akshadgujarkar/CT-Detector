import { Card } from "@/components/ui/card";
import { Brain, Layers, Eye, BarChart3 } from "lucide-react";

const Technology = () => {
  const technologies = [
    {
      icon: Brain,
      title: "Custom CNN Architecture",
      description:
        "Built from scratch using PyTorch, our convolutional neural network is specifically designed for kidney pathology detection across CT and ultrasound modalities.",
      highlights: [
        "Multi-scale feature extraction",
        "Residual connections for gradient flow",
        "Attention mechanisms for region focus",
      ],
    },
    {
      icon: Layers,
      title: "Modality-Aware Preprocessing",
      description:
        "Intelligent preprocessing pipeline automatically detects imaging modality and applies appropriate transformations for optimal analysis.",
      highlights: [
        "CT: Windowing & contrast enhancement",
        "Ultrasound: Speckle reduction",
        "Automatic quality assessment",
      ],
    },
    {
      icon: Eye,
      title: "Explainable AI",
      description:
        "Grad-CAM visualizations and attention maps provide transparency, showing clinicians exactly what regions influenced the diagnosis.",
      highlights: [
        "Heatmap overlays on source images",
        "Feature importance rankings",
        "Confidence scores per region",
      ],
    },
    {
      icon: BarChart3,
      title: "Clinical Data Integration",
      description:
        "Combine imaging with structured clinical data for comprehensive risk assessment using classical ML methods and feature engineering.",
      highlights: [
        "Multi-modal data fusion",
        "Engineered clinical features",
        "Ensemble predictions",
      ],
    },
  ];

  return (
    <section id="technology" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            Innovation
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Cutting-Edge Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our platform combines state-of-the-art deep learning with clinical
            best practices for accurate, interpretable kidney diagnostics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <Card
              key={index}
              className="p-8 hover:shadow-2xl transition-all duration-300 group border-2 hover:border-accent/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-6">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent p-4 group-hover:scale-110 transition-transform shadow-lg">
                    <tech.icon className="w-full h-full text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {tech.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {tech.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {tech.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Technical compliance note */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="p-6 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-primary mt-2" />
              <div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">
                    Hackathon Compliance:
                  </strong>{" "}
                  All models built from scratch using PyTorch. No transfer
                  learning or pre-trained weights. Classical ML methods for
                  structured data (no boosting). Full transparency and
                  interpretability at every step.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Technology;
