import { motion } from "framer-motion";
import myphoto from '../../public/myphoto.png'
export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center">
              <span className="text-primary font-mono text-xl mr-4">01.</span>
              About Me
              <div className="h-px bg-border flex-grow ml-6"></div>
            </h2>

            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Hello! I'm Tarek, a Full Stack Developer based in Cairo, Egypt.
                I enjoy building end-to-end web applications, whether that be
                dashboards, e-commerce platforms, or inventory management systems.
              </p>
              <p>
                With a Bachelor's degree in Management Information Systems and currently
                pursuing a Higher Diploma in Computer Science at Cairo University, I specialize
                in React, TypeScript, Node.js, and PHP — building responsive, database-driven
                applications using MySQL and PostgreSQL.
              </p>
              <p>
                Beyond development, I bring hands-on technical support experience from my
                background in help desk roles, and I'm always working to adopt modern
                development standards and sharpen my skills through continuous learning.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="flex flex-col">
                <span className="text-4xl font-bold text-foreground mb-2">10+</span>
                <span className="text-sm font-mono text-primary">Projects</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-bold text-foreground mb-2 ml-6">2</span>
                <span className="text-sm font-mono text-primary">Years Exp</span>
              </div>
              <div className="flex flex-col">
                <span className="text-4xl font-bold text-foreground mb-2">∞</span>
                <span className="text-sm font-mono text-primary">Coffee</span>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-primary/20 rounded-full translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300 z-0 blur-xl"></div>
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-primary relative z-10 flex items-center justify-center bg-card overflow-hidden group-hover:-translate-y-2 transition-transform duration-300">
                <img
                  src={myphoto}
                  alt="Tarek Abdelkarim"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
