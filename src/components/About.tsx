import { CheckCircle2 } from "lucide-react";

const About = () => {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Taneja Classes</h2>
            <p className="text-lg text-muted-foreground">
              Building a strong foundation for academic excellence since 2014
            </p>
          </div>

          <div className="bg-background rounded-2xl p-8 md:p-12 shadow-card border">
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed mb-6">
                Established in 2014, Taneja Classes has become Karnal's most trusted name in coaching education for 
                CBSE students from Class 9th to 12th. Under the expert guidance of <strong>Sagar Taneja (M.Com, B.Ed.)</strong>, 
                with over 12 years of dedicated teaching experience, we have transformed the academic journey of thousands of students.
              </p>

              <p className="text-foreground leading-relaxed mb-8">
                Our mission is simple yet powerful: to empower every student with conceptual clarity and practical knowledge 
                that extends beyond textbooks. We believe in nurturing not just academic excellence, but also critical thinking 
                and problem-solving skills that prepare students for future challenges.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Experienced Faculty</h4>
                    <p className="text-sm text-muted-foreground">Led by educators with proven track records</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Proven Methodology</h4>
                    <p className="text-sm text-muted-foreground">Concept-based learning with regular assessment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Modern Infrastructure</h4>
                    <p className="text-sm text-muted-foreground">AC classrooms with advanced teaching aids</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Personalized Attention</h4>
                    <p className="text-sm text-muted-foreground">Small batch sizes for focused learning</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
