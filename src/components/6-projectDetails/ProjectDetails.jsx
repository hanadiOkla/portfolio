import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { myProjects } from "../3-main/myProjects";
import "./projectDetails.css";

function ProjectDetails() {
  const { title } = useParams();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  const project = myProjects.find(
    (item) => item.projectTitle === decodeURIComponent(title),
  );

  if (!project) {
    return (
      <div
        className="container"
        style={{
          textAlign: "center",
          color: "var(--title)",
          padding: "5rem 0",
        }}
      >
        <h2>Project Not Found!</h2>
        <Link
          to="/"
          style={{ color: "var(--blue)", marginTop: "1rem", display: "block" }}
        >
          Back to Home
        </Link>
      </div>
    );
  }

  // تنظيف ومعالجة روابط الصور القادمة من الداتا
  const projectImages = (
    project.images && project.images.length > 0
      ? project.images
      : [project.imgPath]
  ).map((img) => (img.startsWith(".") ? img.substring(1) : img));

  const nextSlide = () => {
    setCurrentImgIndex((prev) =>
      prev === projectImages.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentImgIndex((prev) =>
      prev === 0 ? projectImages.length - 1 : prev - 1,
    );
  };

  return (
    <div className="project-details-container">
      {/* 1. السلايدر العلوي للمشروع */}
      <div className="project-slider-section">
        <div className="slider-wrapper">
          <img
            src={projectImages[currentImgIndex]}
            alt={`${project.projectTitle} - slide ${currentImgIndex + 1}`}
            className="slider-image"
          />

          {projectImages.length > 1 && (
            <>
              <button className="slider-arrow prev" onClick={prevSlide}>
                &#10094;
              </button>
              <button className="slider-arrow next" onClick={nextSlide}>
                &#10095;
              </button>

              <div className="slider-dots">
                {projectImages.map((_, idx) => (
                  <span
                    key={idx}
                    className={`dot ${idx === currentImgIndex ? "active" : ""}`}
                    onClick={() => setCurrentImgIndex(idx)}
                  ></span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. الهيكل السفلي المقسم لجهتين متوازيتين (الوصف والكرت الجانبي) */}
      <div className="project-content-grid">
        {/* الجهة اليسرى: لعرض العناوين والوصف التفصيلي بدقة وبدون اختفاء */}
        <div className="project-info-left">
          <h1 className="project-display-title">"{project.projectTitle}"</h1>
          <h3 className="project-display-subtitle">{project.subTitle}</h3>
          <p className="project-display-desc">{project.description}</p>
        </div>

        {/* الجهة اليمنى: كرت الـ Tech Stack وأزرار التحكم */}
        <div className="project-sidebar-right">
          <div className="sticky-action-card">
            <div className="tech-stack-block">
              <h4 className="tech-stack-title">Tech Stack:</h4>
              <ul className="tech-stack-list">
                {project.techStack.map((tech, index) => (
                  <li key={index} className="tech-stack-item">
                    <span className="tech-label">{tech.label}:</span>
                    <span className="tech-value">{tech.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* الأزرار مع الـ SVGs الذكية المدمجة لقراءة الألوان تلقائياً */}
            <div className="action-buttons-wrapper">
              {/* زر Show Website */}
              <a
                href={project.websiteLink}
                target="_blank"
                rel="noreferrer"
                className="action-btn primary-btn"
              >
                <svg
                  className="btn-icon-svg web-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                Show Website
              </a>

              {/* زر View Code - يظهر بشكل مشروط فقط إذا كان الـ githubLink موجوداً بالداتا */}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="action-btn secondary-btn"
                >
                  <svg
                    className="btn-icon-svg github-icon"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                  View Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
