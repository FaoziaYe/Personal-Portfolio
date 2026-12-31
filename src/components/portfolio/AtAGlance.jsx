
import {
  ChartNoAxesColumnIncreasing,
  CodeXml,
  ShieldCheck,
  Award,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const achievements = [
  {
    label: "Projects",
    value: "4+",
    icon: CodeXml,
    href: "/projects",
  },
  {
    label: "Cybersecurity Labs & CTFs",
    value: "Explore",
    icon: ShieldCheck,
    href: "/cybersecurity",
  },
  {
    label: "Certifications",
    value: "Explore",
    icon: Award,
    href: "/certifications",
  },
  {
    label: "Professional Experience",
    value: "Explore",
    icon: BriefcaseBusiness,
    href: "/experience",
  },
  {
    label: "GPA",
    value: "3.70",
    icon: GraduationCap,
    href: "/education",
  },
];

export default function AtAGlance() {
  return (
    <aside
      className="glance-panel"
      aria-labelledby="glance-title"
    >
      <div className="glance-heading">
        <ChartNoAxesColumnIncreasing aria-hidden="true" />

        <h2 id="glance-title">At a Glance</h2>
      </div>

      <ul className="glance-list">
        {achievements.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.label}>
              <a href={item.href} className="glance-row">

                <Icon
                  className="glance-icon"
                  aria-hidden="true"
                />

                <span className="glance-label">
                  {item.label}
                </span>

                <span className="glance-value">
                  {item.value}
                </span>

              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
