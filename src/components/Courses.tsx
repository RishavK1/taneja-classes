import { Button } from "@/components/ui/button";
import { Clock, Users, ArrowRight } from "lucide-react";
import mathsImg from "@/assets/course-maths.jpg";
import accountsImg from "@/assets/course-accounts.jpg";
import scienceImg from "@/assets/course-science.jpg";
import economicsImg from "@/assets/course-economics.jpg";

const courses = [
  {
    title: "Mathematics",
    description: "Complete CBSE Maths curriculum with concept clarity and problem-solving techniques.",
    image: mathsImg,
    duration: "Full Year",
    students: "150+",
    classes: "Class 9-12",
  },
  {
    title: "Accountancy",
    description: "Comprehensive accounts coaching with practical examples and exam-focused preparation.",
    image: accountsImg,
    duration: "Full Year",
    students: "120+",
    classes: "Class 11-12",
  },
  {
    title: "Science",
    description: "Physics, Chemistry & Biology with hands-on learning and conceptual understanding.",
    image: scienceImg,
    duration: "Full Year",
    students: "180+",
    classes: "Class 9-10",
  },
  {
    title: "Economics",
    description: "Macro & Micro economics with real-world applications and exam strategies.",
    image: economicsImg,
    duration: "Full Year",
    students: "100+",
    classes: "Class 11-12",
  },
];

const Courses = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="courses" className="py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Courses</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from our comprehensive range of courses designed for CBSE Class 9th to 12th students
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover-lift border"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={`${course.title} course materials`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground">
                    {course.classes}
                  </span>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6 flex flex-col gap-4">
                <h3 className="text-xl font-bold">{course.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>

                {/* Course Meta */}
                <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                  onClick={scrollToContact}
                >
                  Join Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
