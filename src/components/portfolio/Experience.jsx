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
      "Diagnose and resolve hardware, software and network connectivity issues across 100+ classroom and event technology installations.",
      "Develop and maintain an automated inventory system for 93 AV assets using Microsoft Forms, Power Automate, Excel and Teams.",
      "Manage, prioritize and resolve technical support tickets using TopDesk and maintain classroom documentation in Confluence.",
      "Configure and troubleshoot projectors, mini-PCs, touch panels, digital media presentation systems (DMPS), IP cameras and microphones.",
      "Support Apple TV and Miracast wireless presentation technologies, perform preventive maintenance and conduct equipment audits.",
      "Provide real-time technical support during classes and live events, communicate with end users and escalate complex incidents as needed."
    ],
    skills: [
      "IT Support",
      "Hardware Troubleshooting",
      "Network Troubleshooting",
      "Power Automate",
      "Microsoft 365",
      "AV Systems",
      "TopDesk",
      "Confluence",
      "Incident Escalation",
      "Technical Documentation"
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
      "Manage communications, event coordination and meeting logistics for a 50+ member student organization.",
      "Support technical workshops, coding sessions and professional development events.",
      "Share internship opportunities and career resources with students.",
      "Collaborate with club officers to organize activities and initiatives."
    ],
    skills: [
      "Leadership",
      "Communication",
      "Event Planning",
      "Team Collaboration",
      "Organization"
    ]
  },
  {
    id: 3,
    category: "Professional",
    title: "Social Media Manager (Volunteer)",
    organization: "STEM Her Way",
    period: "June 2026 - September 2026",
    icon: Megaphone,
    responsibilities: [
      "Developed digital content promoting STEM education, mentorship and career opportunities.",
      "Monitored engagement analytics to improve content strategy and digital outreach.",
      "Managed social media communications and content planning.",
      "Supported community engagement and organizational visibility."
    ],
    skills: [
      "Social Media Management",
      "Digital Strategy",
      "Content Creation",
      "Engagement Analytics",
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
      "Coordinate youth STEM workshops, curriculum development and program logistics.",
      "Collaborate with cross-cultural volunteer teams to support educational initiatives.",
      "Mentor STEM program animators and monitor activity quality and student engagement.",
      "Encourage creativity, problem-solving and interest in technology through hands-on learning."
    ],
    skills: [
      "STEM Education",
      "Program Coordination",
      "Curriculum Development",
      "Mentoring",
      "Cross-Cultural Collaboration",
      "Problem Solving"
    ]
  },
  {
    id: 5,
    category: "Professional",
    title: "Peer Academic Leader, Computer Science",
    organization: "Southern Connecticut State University",
    period: "February 2026 - May 2026",
    icon: BookOpen,
    responsibilities: [
      "Facilitated weekly technical problem-solving sessions on programming concepts and data structures.",
      "Collaborated with students to reinforce computer science course concepts.",
      "Encouraged problem-solving, critical thinking and collaborative learning."
    ],
    skills: [
      "Computer Science",
      "Programming",
      "Data Structures",
      "Peer Mentoring",
      "Problem Solving",
      "Communication"
    ]
  },
  {
    id: 6,
    category: "Professional",
    title: "STEM Program Animator",
    organization: "K'nova - Ouagadougou, Burkina Faso",
    period: "April 2025 - August 2025",
    icon: GraduationCap,
    responsibilities: [
      "Facilitated hands-on STEM workshops and educational activities for young learners.",
      "Introduced students to scientific and technological concepts through interactive learning.",
      "Encouraged creativity, curiosity and critical thinking.",
      "Collaborated with program coordinators to prepare and deliver educational activities."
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