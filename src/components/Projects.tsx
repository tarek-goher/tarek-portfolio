import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Nebula Dashboard",
    description: "A responsive admin dashboard for efficient data management, featuring interactive charts, customizable widgets, and a user-friendly interface for monitoring key performance metrics.",
    stack: ["React", "Tailwind"],
    github: "https://github.com/tarek-goher/Dashboard-", 
    live: "https://tarek-goher.github.io/Dashboard-/",  
    image: "https://api.microlink.io/?url=https://tarek-goher.github.io/Dashboard-/&screenshot=true&meta=false&embed=screenshot.url",
    gradient: "from-blue-600/40 to-cyan-400/40"
  },
     {
    title: "Create CV",
    description: "A professional, free CV builder tool supporting both Arabic and English languages, designed to help users create modern and clean resumes easily.",
    stack: [ "React"],
    github: "https://github.com/tarek-goher/create_cv", 
    live: "https://create-cv-ochre.vercel.app/",
    image: "https://api.microlink.io/?url=https://create-cv-ochre.vercel.app/&screenshot=true&meta=false&embed=screenshot.url",
    gradient: "from-amber-600/40 to-orange-400/40"
  },
    {
      title: "SkyShade Landing Page",
      description: "Bilingual (Arabic/English) business landing page with full RTL support, dark/light theme toggle, smooth scroll-reveal animations, and a Lottie-powered hero animation. Built fully responsive from scratch with Tailwind CSS.",
      stack: ["HTML5", "Tailwind CSS", "JavaScript", "Lottie"],
      github: "https://github.com/tarek-goher/TENT",
      live: "https://tarek-goher.github.io/TENT/",
      image: "https://api.microlink.io/?url=https://tarek-goher.github.io/TENT/&screenshot=true&meta=false&embed=screenshot.url",
      gradient: "from-sky-600/40 to-blue-400/40"
    },
    {
      title: "Old Portfolio",
      description: "My previous personal portfolio, showcasing earlier projects and an earlier stage of my development as a developer.",
      stack: ["react", "Lottie"],
      github: "https://github.com/tarek-goher/portfolio",
      live: "https://tarek-goher.github.io/portfolio/",
      image: "https://api.microlink.io/?url=https://tarek-goher.github.io/portfolio/&screenshot=true&meta=false&embed=screenshot.url",
      gradient: "from-slate-600/40 to-gray-400/40"
    }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center">
            <span className="text-primary font-mono text-xl mr-4">03.</span>
            Featured Work
            <div className="h-px bg-border flex-grow ml-6 max-w-md"></div>
          </h2>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 group`}
            >
              {/* Image Area */}
              <div className="w-full md:w-3/5 relative">
                <a href={project.live} className="block relative overflow-hidden rounded-xl bg-card border border-border aspect-video group-hover:border-primary/50 transition-colors duration-500">
                  {project.image ? (
                    <>
                      {/* Real screenshot */}
                      <img
                        src={project.image}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Subtle dark overlay so it still feels part of the same dark theme, lifts on hover */}
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500"></div>
                    </>
                  ) : (
                    <>
                      {/* Fallback: gradient + title placeholder (used while a project has no screenshot yet) */}
                      <div className="absolute inset-0 bg-primary/20 mix-blend-multiply group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`}></div>
                      <div className="absolute inset-0 flex items-center justify-center p-8">
                        <h3 className="text-4xl md:text-5xl font-bold text-white/80 font-mono tracking-tighter drop-shadow-lg transform group-hover:scale-105 transition-transform duration-500">
                          {project.title.split(' ')[0]}
                        </h3>
                      </div>
                    </>
                  )}
                </a>
              </div>

              {/* Content Area */}
              <div className={`w-full md:w-2/5 flex flex-col ${index % 2 !== 0 ? 'md:items-start' : 'md:items-end text-left md:text-right'} relative z-20`}>
                <p className="text-primary font-mono text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-foreground mb-6 hover:text-primary transition-colors">
                  <a href={project.live}>{project.title}</a>
                </h3>
                
                <div className="bg-card p-6 rounded-lg border border-border shadow-xl mb-6 backdrop-blur-sm">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <ul className={`flex flex-wrap gap-4 mb-8 font-mono text-xs text-muted-foreground ${index % 2 !== 0 ? 'justify-start' : 'justify-end'}`}>
                  {project.stack.map(tech => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                
                <div className="flex gap-4 items-center">
                  <a href={project.github} className="text-foreground hover:text-primary transition-colors" aria-label="GitHub Link">
                    <Github size={22} />
                  </a>
                  <a href={project.live} className="text-foreground hover:text-primary transition-colors" aria-label="External Link">
                    <ExternalLink size={22} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
} 