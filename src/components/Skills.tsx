import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    category: "Languages",
    skills: ["C++", "Python", "SQL", "HTML", "CSS", "JavaScript"],
  },
  {
    category: "Frameworks & Libraries",
    skills: ["Flask", "UI/UX"],
  },
  {
    category: "Tools & Platforms",
    skills: ["Visual Studio Code", "GitHub", "Figma", "Google Colab"],
  },
  {
    category: "Other Skills",
    skills: ["Operating Systems", "Computer Communications and Networking"],
  },
];


const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Skills & <span className="gradient-text">Expertise</span>
        </h2>

        <div className="space-y-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="outline"
                    className="text-base py-2 px-4 border-primary/30 hover:bg-primary/10 hover:border-primary transition-all"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
