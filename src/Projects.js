import { motion } from "framer-motion";
import project1 from "./assets/images/project1.jpg";
import project2 from "./assets/images/project2.jpg";
import project3 from "./assets/images/project3.jpg";

function Projects() {
  return (
    <section id="projects">
      <h2>My Projects</h2>

      <div className="projects-container">
        {[project1, project2, project3].map((img, i) => (
          <motion.div
            className="project-card"
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <img src={img} alt="project" />
            <h3>Project {i + 1}</h3>
            <p>Modern responsive web app</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;