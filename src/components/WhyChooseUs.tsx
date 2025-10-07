import { AirVent, Users2, TrendingUp, Wifi, BookOpen, Clock } from "lucide-react";

const reasons = [
  {
    icon: AirVent,
    title: "AC Classrooms",
    description: "Comfortable learning environment with modern air-conditioned classrooms",
  },
  {
    icon: Users2,
    title: "Small Batch Size",
    description: "20:1 student-teacher ratio ensuring personalized attention for every student",
  },
  {
    icon: TrendingUp,
    title: "100% Success Rate",
    description: "Proven track record with consistently excellent board exam results",
  },
  {
    icon: Wifi,
    title: "Online + Offline",
    description: "Flexible learning options with both physical and online class availability",
  },
  {
    icon: BookOpen,
    title: "Study Material",
    description: "Comprehensive notes and practice materials aligned with CBSE curriculum",
  },
  {
    icon: Clock,
    title: "Flexible Timings",
    description: "Multiple batch timings to accommodate different school schedules",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Taneja Classes?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our student-focused approach and commitment to excellence
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-card border shadow-card hover-lift"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
