const projects = [
  {
    title: "STEM Word Guessing Game",
    description:
      "A STEM-themed guessing game featuring hints, limited attempts, and educational challenges designed to make learning more engaging.",
    image: "/projects/project1.png",
        link: "https://flutterguessword.netlify.app",
    tags: ["JavaScript", "Game", "STEM"],
  },
  {
    title: "Dream Homes Inc",
    description:
      "A modern real-estate website concept focused on trust, relationships, and helping customers find their ideal home.",
    image: "/projects/project4.png",
    link: "https://dreamhomesinc.netlify.app/",
    tags: ["React", "Business", "UI Design"],
  },
  {
    title: "Science Quiz",
    description:
      "An interactive science quiz with engaging questions, polished styling, and a user-friendly experience.",
    image: "/projects/project3.png",
        link: "https://luxury-crumble-c536c5.netlify.app",
    tags: ["Quiz", "CSS", "Science"],
  },
  {
    title: "To-Do App",
    description:
      "A simple yet effective to-do list application with a clean interface and seamless task management.",
    image: "/projects/project5.png",
    link: "https://to-do-app-bay-delta.vercel.app/",
    tags: ["React", "Task management", "JavaScript"],
  },
   {
    title: "Quiz Library",
    description: "A comprehensive library of interactive quizzes across various subjects.",
    image: "/projects/project6.png",
    link: "https://quiz-library-flax.vercel.app/",
    tags: ["Quiz", "Education", "JavaScript"],
  },
  {
    title:"Weather Bird",
    description:"A simple weather application that provides real-time forecasts and conditions.",
    image:"/projects/project7.png",
    link:"https://weather-bird-self.vercel.app/",
    tags:["Weather", "JavaScript", "API"],
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-secondary-foreground text-sm font-medium tracking-[0.2em] uppercase animate-fade-in">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-in animation-delay-200">
            A selection of projects showcasing interactive experiences,
            creative design, and practical web development.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-4">
                <h3 className="text-2xl font-semibold text-white group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/*Link to project*/}
                <p className="text-muted-foreground leading-relaxed">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    View Project
                  </a>
                </p>

                {/* Tags */}
                {project.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};