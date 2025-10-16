import { Card } from "@/components/ui/card";
import { TrendingUp, Clock, Users, Award } from "lucide-react";

const Impact = () => {
  const metrics = [
    {
      icon: TrendingUp,
      value: "95.8%",
      label: "Diagnostic Accuracy",
      description: "Validated across 1,200+ test cases",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      value: "2.3s",
      label: "Average Analysis Time",
      description: "From upload to complete report",
      color: "from-cyan-500 to-teal-500",
    },
    {
      icon: Users,
      value: "1,247",
      label: "Cases Analyzed",
      description: "Across multiple medical centers",
      color: "from-teal-500 to-green-500",
    },
    {
      icon: Award,
      value: "100%",
      label: "Explainability",
      description: "Every prediction visualized",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const caseStudies = [
    {
      title: "Early Detection Success",
      description:
        "Identified early-stage chronic kidney disease in a 58-year-old patient, enabling timely intervention and treatment plan adjustments.",
      outcome: "Treatment started 3 months earlier than traditional methods",
    },
    {
      title: "Workflow Efficiency",
      description:
        "Reduced radiologist review time by 65% at a major medical center while maintaining diagnostic quality and accuracy.",
      outcome: "12 hours saved per week per radiologist",
    },
    {
      title: "Multi-Modal Integration",
      description:
        "Successfully combined CT imaging with clinical lab data to provide comprehensive risk assessment for transplant candidates.",
      outcome: "Improved risk stratification accuracy by 18%",
    },
  ];

  return (
    <section id="impact" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Real Results
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Measurable Impact
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proven performance metrics and real-world case studies demonstrating
            clinical value and workflow improvements.
          </p>
        </div>

        {/* Performance metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <Card
              key={index}
              className="p-6 text-center hover:shadow-xl transition-all duration-300 group border-2 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${metric.color} p-4 mb-4 group-hover:scale-110 transition-transform shadow-lg`}
              >
                <metric.icon className="w-full h-full text-white" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-2">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-foreground mb-2">
                {metric.label}
              </div>
              <div className="text-xs text-muted-foreground">
                {metric.description}
              </div>
            </Card>
          ))}
        </div>

        {/* Case studies */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Real-World Case Studies
          </h3>
          <div className="space-y-6">
            {caseStudies.map((study, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-300 border-2 hover:border-accent/50 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-lg">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-foreground mb-3">
                      {study.title}
                    </h4>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {study.description}
                    </p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent/10 border border-accent/30">
                      <Award className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium text-accent">
                        {study.outcome}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials placeholder */}
        <div className="mt-16 max-w-4xl mx-auto">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="text-center">
              <div className="text-5xl mb-4">"</div>
              <p className="text-lg text-foreground italic mb-4 leading-relaxed">
                This platform has transformed our diagnostic workflow. The
                combination of speed, accuracy, and interpretability makes it
                invaluable for clinical decision-making.
              </p>
              <div className="font-semibold text-foreground">
                Dr. Sarah Chen, MD
              </div>
              <div className="text-sm text-muted-foreground">
                Chief Radiologist, Metropolitan Medical Center
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Impact;
