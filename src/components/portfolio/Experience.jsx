import { useState } from "react";

import {
  Flower2,
  Monitor,
  Users,
  Megaphone,
  GraduationCap,
  BookOpen,
} from "lucide-react";

import "../../styles/experience.css";

const experiences = [
  {
    id: 1,
    category: "Professional",
    title: "AV Technician",
    organization: "Southern Connecticut State University",
    period: "January 2026 - Present",
    icon: Monitor,
    responsibilities: [
      "Provide technical support for classroom technology and audiovisual equipment.",
      "Troubleshoot computers, projectors, displays, microphones and wireless presentation systems.",
      "Developed an automated equipment inventory and checkout system using Microsoft Forms, Power Automate, Excel and Teams.",
      "Support campus events, maintain technical documentation and manage support tickets."
    ],
    skills: [
      "IT Support",
      "Troubleshooting",
      "Power Automate",
      "Microsoft 365",
      "AV Systems",
      "Ticket Management"
    ]
  },
  {
    id: 2,
    category: "Leadership",
    title: "Computer Science Club Secretary",
    organization: "Southern Connecticut State University",
    period: "April 2026 - Present",
    icon: Users,
    responsibilities: [
      "Coordinate club communications, meetings and student engagement.",
      "Support technical workshops, coding sessions and professional development events.",
      "Share internship opportunities and career resources with students.",
      "Collaborate with club officers to organize activities and initiatives."
    ],
    skills: [
      "Leadership",
      "Communication",
      "Event Planning",
      "Team Collaboration"
    ]
  },
  {
    id: 3,
    category: "Professional",
    title: "Social Media Manager",
    organization: "STEM Her Way",
    period: "June 2026- September 2026",
    icon: Megaphone,
    responsibilities: [
      "Developed digital content supporting STEM education and awareness.",
      "Managed social media communications and content planning.",
      "Supported community engagement and organizational visibility."
    ],
    skills: [
      "Social Media Management",
      "Digital Strategy",
      "Content Creation",
      "Communication"
    ]
  },
  {
    id: 4,
    category: "Professional",
    title: "Assistant Educational Coordinator",
    organization: "K'nova - Ouagadougou, Burkina Faso",
    period: "June 2026 - Present",
    icon: GraduationCap,
    responsibilities: [
      "Supported the coordination of STEM educational activities.",
      "Facilitated hands-on learning experiences for students.",
      "Encouraged creativity, problem-solving and interest in technology.",
      "Collaborated with educators to support program activities."
    ],
    skills: [
      "STEM Education",
      "Coordination",
      "Mentoring",
      "Problem Solving"
    ]
  },
  {
    id: 5,
    category: "Professional",
    title: "Peer Assisted Learning Student",
    organization: "Southern Connecticut State University",
    period: "February 2026 - May 2026",
    icon: BookOpen,
    responsibilities: [
      "Supported peer learning in computer science.",
      "Collaborated with students to reinforce course concepts.",
      "Encouraged problem-solving and collaborative learning."
    ],
    skills: [
      "Computer Science",
      "Peer Learning",
      "Communication"
    ]
  },
  {
  id: 6,
  category: "Professional",
  title: "STEM Animator",
  organization: "K'nova - Ouagadougou, Burkina Faso",
  period: "April 2025 - August 2025",
  icon: GraduationCap,
  responsibilities: [
    "Facilitated interactive STEM activities and educational workshops.",
    "Introduced students to scientific and technological concepts through hands-on learning.",
    "Encouraged creativity, curiosity and critical thinking.",
    "Supported the preparation and delivery of educational activities."
  ],
  skills: [
    "STEM Education",
    "Workshop Facilitation",
    "Public Speaking",
    "Mentoring",
    "Team Collaboration"
  ]
}
];
const experienceOrder = [1, 6, 4, 5, 3, 2];

experiences.sort(
  (a, b) =>
    experienceOrder.indexOf(a.id) -
    experienceOrder.indexOf(b.id)
);
const categories = [
  "All Experience",
  "Professional",
  "Leadership",
];

export default function Experience() {
  const [activeCategory, setActiveCategory] =
    useState("All Experience");

  const filteredExperiences =
    activeCategory === "All Experience"
      ? experiences
      : experiences.filter(
          (experience) =>
            experience.category === activeCategory
        );

  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <header className="experience-heading">
        <p className="experience-eyebrow">
          My Professional Journey
        </p>

        <h2 id="experience-title">
          Experience & Growth
        </h2>

        <div
          className="experience-decoration"
          aria-hidden="true"
        >
          <span />
          <Flower2 />
          <span />
        </div>

        <p className="experience-introduction">
          A journey shaped by technology, leadership,
          creativity and continuous learning.
        </p>
      </header>

      <div
        className="experience-filters"
        role="group"
        aria-label="Filter experience by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="experience-filter"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p
        className="sr-only"
        role="status"
        aria-live="polite"
      >
        Showing {filteredExperiences.length} experiences.
      </p>

      <ol className="experience-timeline">
        {filteredExperiences.map((experience) => {
          const Icon = experience.icon;

          return (
            <li
              className="experience-entry"
              key={experience.id}
            >
              <div
                className="experience-marker"
                aria-hidden="true"
              >
                <Icon />
              </div>

              <article className="experience-card">
                <div className="experience-card-top">
                  <span className="experience-category">
                    {experience.category}
                  </span>

                  {experience.period && (
                    <span className="experience-period">
                      {experience.period}
                    </span>
                  )}
                </div>

                <h3>{experience.title}</h3>

                <p className="experience-organization">
                  {experience.organization}
                </p>

                <ul className="experience-responsibilities">
                  {experience.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <ul
                  className="experience-skills"
                  aria-label="Skills developed"
                >
                  {experience.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}