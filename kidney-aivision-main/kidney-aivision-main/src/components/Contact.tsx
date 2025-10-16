import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MessageSquare, Shield } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description:
        "Thank you for reaching out. We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", organization: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Get in Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Questions about our platform? Interested in collaboration? We'd love
            to hear from you.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info cards */}
          <div className="space-y-6">
            <Card className="p-6 hover:shadow-lg transition-all border-2 hover:border-primary/50">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-3 mb-4">
                <Mail className="w-full h-full text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Email Us</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Get in touch via email
              </p>
              <a
                href="mailto:team@kidneyhealth.ai"
                className="text-sm text-primary hover:underline"
              >
                team@kidneyhealth.ai
              </a>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border-2 hover:border-primary/50">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-3 mb-4">
                <MessageSquare className="w-full h-full text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Live Chat</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Real-time support available
              </p>
              <button className="text-sm text-primary hover:underline">
                Start chat →
              </button>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-all border-2 hover:border-accent/50">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-teal-500 p-3 mb-4">
                <Shield className="w-full h-full text-white" />
              </div>
              <h3 className="font-bold text-foreground mb-2">
                Privacy & Security
              </h3>
              <p className="text-sm text-muted-foreground">
                HIPAA-compliant data handling. Your information is encrypted and
                secure.
              </p>
            </Card>
          </div>

          {/* Contact form */}
          <Card className="lg:col-span-2 p-8 border-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <Input
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Organization
                </label>
                <Input
                  placeholder="Your organization (optional)"
                  value={formData.organization}
                  onChange={(e) =>
                    setFormData({ ...formData, organization: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message *
                </label>
                <Textarea
                  required
                  placeholder="Tell us about your inquiry..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy and
                terms of service.
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
