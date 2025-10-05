const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-lg">
           I’m Prahasini, a B.Tech student interested in web development and design.
           I like creating simple, user-friendly websites and applications.
           Right now, I’m learning modern tools for web development and exploring AI projects.
           My goal is to keep improving and build projects that make a real impact.
          </p>
          
          <p className="text-lg">
           Beyond coding, I’m curious, detail-oriented, and always eager to learn new things that can add value to my work. My goal is to grow as a developer and contribute to projects that make a real difference.
          </p>

          
        </div>
      </div>
    </section>
  );
};

export default About;
