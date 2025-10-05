import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Hand Detection Project",
    description: "Developed a real-time hand detection system using Python, OpenCV, and MediaPipe. The app tracks hand landmarks, counts fingers, and recognizes simple gestures through webcam input.",
    tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision","Gesture Recognition","Machine Learning (basic)","Real-time Detection"],
    link: "#",
    github: "https://github.com/prahasini126/hand-detector",
  },
  {
    title: "Brain Tumor Detection App",
    description: "An AI-powered web app that detects brain tumors from MRI scans in real time. Built with TensorFlow and Streamlit for a clean, interactive user experience.",
    tags: ["Machine Learning", "Deep Learning", "CNN", "Python","TensorFlow","Streamlit","AI",],
    github: "https://github.com/prahasini126/brain_tumor_app",
  },
  {
    title: "Task Manager",
    description: "Task Manager with SQL Storage is a full-stack web app for managing daily tasks. Users can add, complete, delete, and view tasks through a clean, responsive UI. Built with Flask and SQL, it demonstrates CRUD operations, database management, and front-end/back-end integration.",
    tags: ["Python", "Flask", "SQL", "Full stack Development","CRUD Applications"],
    github: "https://github.com/prahasini126/Task-Manager",
  },
  {
    title: "5-Day-Weather-Forecast",
    description: "A responsive React app built with Redux Toolkit that shows a 5-day weather forecast for any city. Users can search locations and view real-time temperature and conditions via the OpenWeather API in a clean, modern UI.",
    tags: ["React", "Redux Toolkit", "JavaScript", "OpenWeather API", "Weather App", "Web Development", "Frontend", "API Integration", "Responsive Design"],
    github: "https://github.com/prahasini126/5-Day-Weather-Forecast",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-gradient-subtle">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Featured <span className="gradient-text">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="group hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-glow bg-card/50 backdrop-blur"
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="flex gap-2">
                    <a 
                      href={project.github}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                    <a 
                      href={project.link}
                      className="text-muted-foreground hover:text-primary transition-colors"
                      aria-label="View live project"
                    >
                      <ExternalLink className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                <CardDescription className="text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="secondary"
                      className="bg-primary/10 text-primary hover:bg-primary/20"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
