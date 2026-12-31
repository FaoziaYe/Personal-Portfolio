const technologies = [
  { name: "Python", icon: "python" },
  { name: "Java", icon: "java" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Node.js", icon: "nodejs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "PHP", icon: "php" },
  { name: "GitHub", icon: "github" },
  {
    name: "Wireshark",
    icon: "https://api.iconify.design/simple-icons/wireshark.svg?color=%231679A7",
    custom: true,
  },
];

export default function TechStack() {
  return (
    <section
      className="tech-stack"
      aria-labelledby="tech-stack-title"
    >
      <h2 id="tech-stack-title">My Tech Stack</h2>

      <span className="tech-divider" aria-hidden="true" />

      <ul className="tech-icons">
        {technologies.map((technology) => (
          <li
            key={technology.name}
            className="tech-item"
            title={technology.name}
          >
            <img
              src={
                technology.custom
                  ? technology.icon
                  : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technology.icon}/${technology.icon}-original.svg`
              }
              alt=""
              width="36"
              height="36"
            />

            <span className="tech-name">
              {technology.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}