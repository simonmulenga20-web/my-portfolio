import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";

function Skills() {
  return (
    <section>
      <h2>My Skills</h2>

      <div className="skills">
        <div className="skill-card">
          <FaHtml5 size={40} />
          <p>HTML</p>
        </div>

        <div className="skill-card">
          <FaCss3Alt size={40} />
          <p>CSS</p>
        </div>

        <div className="skill-card">
          <FaJs size={40} />
          <p>JavaScript</p>
        </div>

        <div className="skill-card">
          <FaReact size={40} />
          <p>React</p>
        </div>
      </div>
    </section>
  );
}

export default Skills;