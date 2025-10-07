import { GraduationCap, Users, Target, Award } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Best Faculty",
    description: "Learn from experienced educators with 12+ years of teaching expertise and proven track record.",
  },
  {
    icon: Target,
    title: "Concept-Based Learning",
    description: "Deep conceptual understanding with practical applications for long-term retention and success.",
  },
  {
    icon: Users,
    title: "Small Batch Size",
    description: "Personalized attention with 20:1 student-teacher ratio ensuring focused learning.",
  },
  {
    icon: Award,
    title: "Regular Tests",
    description: "Continuous assessment and feedback to track progress and identify improvement areas.",
  },
];

const Features = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-background border shadow-card hover-lift"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
