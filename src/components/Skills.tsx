import { motion } from "framer-motion";
import { Cloud } from "lucide-react";
import { 
  SiReact, SiTypescript, SiJavascript, SiHtml5,
  SiPhp, SiNodedotjs, SiExpress, SiMysql, SiPostgresql, 
  SiLaravel, SiMui, SiGit
} from "react-icons/si";

const skills = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "Material UI", icon: SiMui, color: "#007FFF" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 100 }
  }
};

export function Skills( ) {
  return (
    <section id="skills" className="py-24 bg-card relative z-10 border-y border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold flex items-center">
            <span className="text-primary font-mono text-xl mr-4">02.</span>
            Technical Arsenal
            <div className="h-px bg-border flex-grow ml-6 max-w-xs"></div>
          </h2>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              className="flex items-center gap-4 p-4 rounded-lg bg-background border border-border hover:border-primary/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.1)] transition-all duration-300 group"
            >
              <div 
                className="w-10 h-10 rounded bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
              >
                <skill.icon size={24} className="text-foreground group-hover:text-[var(--hover-color)] transition-colors" style={{ '--hover-color': skill.color } as any} />
              </div>
              <span className="font-medium text-foreground group-hover:text-primary transition-colors">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
