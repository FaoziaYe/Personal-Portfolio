import {
  Flower2,
  GraduationCap,
  BookOpen,
  MapPin,
  CalendarDays,
  Award,
  CodeXml,
  Users,
  Globe,
  University
} from "lucide-react";

import {
  education,
  campusActivities
} from "../../data/education";

import "../../styles/education.css";

const activityIcons = {
  code: CodeXml,
  users: Users,
  award: Award,
  globe: Globe
};

/* =========================
   Undergraduate Education
========================= */

function UndergraduateEducation() {
  return (
    <article className="education-card">

      <div className="education-card-header">

        <div className="education-icon">
          <University aria-hidden="true" />
        </div>

        <div className="education-card-heading">

          <p className="education-degree-type">
            Undergraduate Education
          </p>

          <h3>{education.institution}</h3>

          <p className="education-degree">
            {education.degree}
          </p>

          <p className="education-location">
            <MapPin aria-hidden="true" />
            {education.location}
          </p>

        </div>

      </div>

      <div className="education-statistics">

        <div className="education-statistic">

          <Award aria-hidden="true" />

          <strong>{education.gpa}</strong>

          <span>Cumulative GPA</span>

        </div>

        <div className="education-statistic">

          <CalendarDays aria-hidden="true" />

          <strong>{education.graduation}</strong>

          <span>Expected Graduation</span>

        </div>

        <div className="education-statistic">

          <GraduationCap aria-hidden="true" />

          <strong>{education.status}</strong>

          <span>Degree Status</span>

        </div>

      </div>

      <p className="education-description">
        {education.description}
      </p>

      <div className="education-coursework">

        <h4>
          <BookOpen aria-hidden="true" />
          Relevant Coursework
        </h4>

        <ul className="education-tags">

          {education.coursework.map((course) => (
            <li key={course}>{course}</li>
          ))}

        </ul>

      </div>

    </article>
  );
}

/* =========================
   Graduate Studies
========================= */

function GraduateEducation() {
  const graduate = education.graduateStudies;

  if (!graduate) return null;

  const progress = Math.round(
    (graduate.creditsCompleted /
      graduate.totalCredits) * 100
  );

  return (
    <article className="education-card graduate-card">

      <div className="education-card-header">

        <div className="education-icon">
          <GraduationCap aria-hidden="true" />
        </div>

        <div className="education-card-heading">

          <p className="education-degree-type">
            Graduate-Level Studies
          </p>

          <h3>{graduate.degree}</h3>

          <p className="education-degree">
            {graduate.institution}
          </p>

          <p className="education-program">
            {graduate.program}
          </p>

        </div>

      </div>

      <div className="graduate-progress">

        <div className="graduate-progress-header">

          <label htmlFor="graduate-credit-progress">
            Graduate Credits Completed
          </label>

          <strong>
            {graduate.creditsCompleted} / {graduate.totalCredits}
          </strong>

        </div>

        <progress
          id="graduate-credit-progress"
          className="graduate-progress-bar"
          value={graduate.creditsCompleted}
          max={graduate.totalCredits}
          aria-describedby="graduate-progress-description"
        >
          {progress}%
        </progress>

        <p id="graduate-progress-description">
          {progress}% of graduate credit requirements
          completed
        </p>

      </div>

      <p className="education-description">
        {graduate.description}
      </p>

      <p className="graduate-status">
        <BookOpen aria-hidden="true" />
        Graduate coursework completed toward the degree.
        Degree not yet awarded.
      </p>

      <div className="education-coursework">

        <h4>
          <BookOpen aria-hidden="true" />
          Graduate Focus Areas
        </h4>

        <ul className="education-tags">

          {graduate.focusAreas.map((area) => (
            <li key={area}>{area}</li>
          ))}

        </ul>

      </div>

    </article>
  );
}

/* =========================
   Campus Activity Card
========================= */

function ActivityCard({ activity }) {
  const Icon = activityIcons[activity.icon] || Users;

  return (
    <article className="campus-activity-card">

      <div className="campus-activity-icon">
        <Icon aria-hidden="true" />
      </div>

      <div className="campus-activity-heading">

        <h4>{activity.name}</h4>

        <p className="campus-activity-role">
          {activity.role}
        </p>

        {activity.period && (
          <p className="campus-activity-period">
            <CalendarDays aria-hidden="true" />
            {activity.period}
          </p>
        )}

      </div>

      <p className="campus-activity-description">
        {activity.description}
      </p>

      <ul
        className="education-tags"
        aria-label="Related skills"
      >

        {activity.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}

      </ul>

    </article>
  );
}

/* =========================
   Main Education Section
========================= */

export default function Education() {
  return (
    <section
      id="education"
      className="education-section"
      aria-labelledby="education-title"
      tabIndex={-1}
    >

      <header className="education-heading">

        <p className="education-eyebrow">
          The Foundation of My Journey
        </p>

        <h2 id="education-title">
          Education & Involvement
        </h2>

        <div
          className="education-decoration"
          aria-hidden="true"
        >
          <span />
          <Flower2 />
          <span />
        </div>

        <p className="education-introduction">
          Building a strong academic foundation through
          undergraduate and graduate-level studies,
          continuous learning, leadership and active
          involvement in my university community.
        </p>

      </header>

      <div className="education-grid">

        <UndergraduateEducation />

        <GraduateEducation />

      </div>

      <section
        className="campus-activities"
        aria-labelledby="campus-activities-title"
      >

        <header className="campus-activities-heading">

          <p className="education-eyebrow">
            Beyond the Classroom
          </p>

          <h3 id="campus-activities-title">
            Campus Involvement
          </h3>

          <p>
            Contributing to communities that encourage
            leadership, collaboration, academic excellence
            and professional growth.
          </p>

        </header>

        <div className="campus-activities-grid">

          {campusActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
            />
          ))}

        </div>

      </section>

    </section>
  );
}