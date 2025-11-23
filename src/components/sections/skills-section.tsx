import { skills } from "@/lib/data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Technical Skills</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            A look at the technologies, languages, and tools I work with.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillCategory) => (
            <Card key={skillCategory.category} className="glass-card group hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
              <CardHeader className="flex-row items-center gap-4">
                <skillCategory.icon className="w-8 h-8 text-accent transition-transform duration-300 group-hover:scale-110" />
                <CardTitle className="font-headline text-2xl">{skillCategory.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {skillCategory.list.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">{skill}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
