import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { useAccessibility } from "../../context/AccessibilityContext";
import {
  Flower2,
  Search,
  Wallet,
  Globe,
  Workflow,
  Cpu,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CodeXml,
  X,
  LockKeyhole,
  ImageOff
} from "lucide-react";

import {
  projects,
  projectCategories
} from "../../data/projects";

import "../../styles/projects.css";

const projectIcons = {
  search: Search,
  wallet: Wallet,
  globe: Globe,
  workflow: Workflow,
  cpu: Cpu,
  flower: Flower2
};

function ProjectCover({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  const Icon = projectIcons[project.icon] || ImageOff;

  return (
    <div className="project-cover">
      {project.cover && !imageFailed ? (
        <img
          src={project.cover}
          alt={`${project.title} project preview`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="project-cover-placeholder">
          <Icon aria-hidden="true" />
          <span>{project.title}</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className="project-card">
      <ProjectCover project={project} />

      <div className="project-card-content">
        <div className="project-card-meta">
          <span>{project.category}</span>

          <span className="project-status">
            {project.status}
          </span>
        </div>

        <h3>{project.title}</h3>

        <p className="project-type">
          {project.type}
        </p>

        <p className="project-description">
          {project.description}
        </p>

        <ul
          className="project-technologies"
          aria-label="Technologies used"
        >
          {project.technologies.slice(0, 4).map((technology) => (
            <li key={technology}>{technology}</li>
          ))}

          {project.technologies.length > 4 && (
            <li>
              +{project.technologies.length - 4} more
            </li>
          )}
        </ul>

        <div className="project-card-footer">
          <button
            type="button"
            className="project-details-button"
            onClick={onOpen}
            aria-label={`View details for ${project.title}`}
            aria-haspopup="dialog"
          >
            View Project
            <ArrowUpRight aria-hidden="true" />
          </button>

          {project.github && !project.repositoryPrivate && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-github-link"
              aria-label={`${project.title} on GitHub (opens in a new tab)`}
            >
              <Github aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectGallery({ screenshots, title }) {
  const [activeImage, setActiveImage] = useState(0);
  const imageRef = useRef(null);

const { effectiveReducedMotion } = useAccessibility();

useEffect(() => {
  const image = imageRef.current;

  if (!image) return;

  if (effectiveReducedMotion) {
    gsap.set(image, {
      clearProps: "opacity"
    });

    return;
  }

  const animation = gsap.fromTo(
    image,
    { opacity: 0.65 },
    {
      opacity: 1,
      duration: 0.25,
      ease: "power2.out",
      clearProps: "opacity"
    }
  );

  return () => animation.kill();
}, [activeImage, effectiveReducedMotion]);
  if (!screenshots.length) {
    return null;
  }

  const currentImage = screenshots[activeImage];

  function previousImage() {
    setActiveImage(
      (current) =>
        (current - 1 + screenshots.length) %
        screenshots.length
    );
  }

  function nextImage() {
    setActiveImage(
      (current) =>
        (current + 1) % screenshots.length
    );
  }

  return (
    <section
      className="project-gallery"
      aria-label={`${title} screenshot gallery`}
    >
      <h3>Project Gallery</h3>

      <figure className="project-gallery-main">
        <img
          ref={imageRef}
          src={currentImage.src}
          alt={`${title}: ${currentImage.caption}`}
        />

        <figcaption aria-live="polite">
          {currentImage.caption}
        </figcaption>
      </figure>

      {screenshots.length > 1 && (
        <>
          <div className="project-gallery-controls">
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous screenshot"
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <span aria-live="polite">
              {activeImage + 1} / {screenshots.length}
            </span>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next screenshot"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </div>

          <div
            className="project-gallery-thumbnails"
            role="group"
            aria-label="Select a screenshot"
          >
            {screenshots.map((screenshot, index) => (
              <button
                type="button"
                key={screenshot.src}
                onClick={() => setActiveImage(index)}
                aria-label={`Show ${screenshot.caption}`}
                aria-pressed={activeImage === index}
              >
                <img
                  src={screenshot.src}
                  alt=""
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function ProjectDetails({ project, onClose }) {
  const dialogRef = useRef(null);
  const animationRef = useRef(null);
  const isClosingRef = useRef(false);

  const { effectiveReducedMotion } = useAccessibility();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    animationRef.current?.kill();

    if (effectiveReducedMotion) {
      gsap.set(dialog, {
        clearProps: "opacity,transform"
      });

      if (isClosingRef.current) {
        dialog.close();
      }
    } else if (!isClosingRef.current) {
      animationRef.current = gsap.fromTo(
        dialog,
        {
          opacity: 0,
          y: 8
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: "power2.out",
          clearProps: "opacity,transform"
        }
      );
    }

    return () => {
      animationRef.current?.kill();
    };
  }, [effectiveReducedMotion]);

  function closeDialog() {
    const dialog = dialogRef.current;

    if (!dialog?.open || isClosingRef.current) return;

    animationRef.current?.kill();

    if (effectiveReducedMotion) {
      dialog.close();
      return;
    }

    isClosingRef.current = true;

    dialog.classList.add("is-closing");

    animationRef.current = gsap.to(dialog, {
      opacity: 0,
      y: 5,
      duration: 0.18,
      ease: "power2.in",

      onComplete: () => {
        dialog.close();
        dialog.classList.remove("is-closing");
        isClosingRef.current = false;

        gsap.set(dialog, {
          clearProps: "opacity,transform"
        });
      }
    });
  }

  return (
    <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby="project-dialog-title"
        onClose={onClose}
        onCancel={(event) => {
            event.preventDefault();
            closeDialog();
        }}
    >
      <header className="project-dialog-header">
        <div>
          <p className="project-dialog-category">
            {project.category} · {project.type}
          </p>

          <h2 id="project-dialog-title">
            {project.title}
          </h2>
        </div>

        <button
          type="button"
          className="project-dialog-close"
          onClick={closeDialog}
          aria-label="Close project details"
          autoFocus
        >
          <X aria-hidden="true" />
        </button>
      </header>

      <div className="project-dialog-content">
        <ProjectGallery
          key={project.id}
          screenshots={project.screenshots}
          title={project.title}
        />

        <section className="project-detail-section">
          <h3>Project Overview</h3>
          <p>{project.overview}</p>
        </section>

        <section className="project-detail-section">
          <h3>Main Features</h3>

          <ul className="project-detail-list">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <section className="project-detail-section">
          <h3>My Contributions</h3>

          <ul className="project-detail-list">
            {project.contributions.map((contribution) => (
              <li key={contribution}>{contribution}</li>
            ))}
          </ul>
        </section>

        <section className="project-detail-section">
          <h3>Technologies & Tools</h3>

          <ul className="project-technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </section>

        <div className="project-detail-links">
          {project.github && !project.repositoryPrivate && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-external-link"
            >
              <Github aria-hidden="true" />
              View Source Code (new tab)
            </a>
          )}

          {project.github && project.repositoryPrivate && (
            <p className="project-private-notice">
              <LockKeyhole aria-hidden="true" />
              Source code is currently private.
            </p>
          )}

          {project.demo && project.demo !== "#home" && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-external-link"
            >
              Live Demo (new tab)
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}

          {project.demo === "#home" && (
            <p className="project-current-website">
              You're currently exploring this project.
            </p>
          )}
        </div>
      </div>

      <footer className="project-dialog-footer">
        <button
          type="button"
          className="project-close-button"
          onClick={closeDialog}
        >
          Close Project
        </button>
      </footer>
    </dialog>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState("All Projects");

  const [selectedProject, setSelectedProject] =
    useState(null);

  const triggerRef = useRef(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  function openProject(project) {
    triggerRef.current = document.activeElement;
    setSelectedProject(project);
  }

  function closeProject() {
    setSelectedProject(null);
    triggerRef.current?.focus();
  }

  return (
    <section
      id="projects"
      className="projects-section"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <header className="projects-heading">
        <p className="projects-eyebrow">
          From Ideas to Reality
        </p>

        <h2 id="projects-title">
          Selected Projects
        </h2>

        <div
          className="projects-decoration"
          aria-hidden="true"
        >
          <span />
          <Flower2 />
          <span />
        </div>

        <p className="projects-introduction">
          A collection of projects combining technology,
          creativity, security and real-world
          problem-solving.
        </p>
      </header>

      <div
        className="project-filters"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((category) => (
          <button
            type="button"
            key={category}
            className="project-filter"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status">
        Showing {filteredProjects.length} projects.
      </p>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={() => openProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectDetails
          key={selectedProject.id}
          project={selectedProject}
          onClose={closeProject}
        />
      )}
    </section>
  );
}
