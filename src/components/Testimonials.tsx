import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    class: "Class 12 - Commerce",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Priya",
    rating: 5,
    text: "Taneja Classes helped me score 95% in Accounts. The teaching method is excellent and Sagar sir explains every concept with real-world examples. Highly recommended!",
  },
  {
    name: "Rahul Verma",
    class: "Class 10 - Science",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul",
    rating: 5,
    text: "Best coaching in Karnal! Small batch size means sir gives personal attention to each student. My Maths improved significantly after joining here.",
  },
  {
    name: "Anjali Gupta",
    class: "Class 11 - Commerce",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Anjali",
    rating: 5,
    text: "The study material and regular tests helped me stay on track. AC classrooms and friendly environment make learning enjoyable. Thank you Taneja Classes!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Students Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from students who have achieved excellence with Taneja Classes
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-background rounded-2xl p-8 shadow-card hover-lift border"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="h-8 w-8 text-accent/20" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.text}"</p>

              {/* Student Info */}
              <div className="flex items-center gap-4 pt-4 border-t">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full border-2 border-accent/20"
                />
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.class}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
