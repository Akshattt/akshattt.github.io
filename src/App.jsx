import { useState } from 'react';
import './App.css';

const projects = [
  {
    id: '01',
    title: 'NavFusion',
    category: 'Autonomous Navigation',
    description:
      'An integrated multi-sensor perception pipeline utilizing six surround-view cameras and LiDAR measurements. Implements geometric BEV generation, Inverse Perspective Mapping, ground segmentation, camera-LiDAR fusion, occupancy-grid generation and obstacle inflation for autonomous navigation and path planning.',
    technologies: [
      'Python',
      'OpenCV',
      'NumPy',
      'nuScenes',
      'LiDAR',
      'IPM',
      'RANSAC',
      'Sensor Fusion',
      'Occupancy Grid',
      'Obstacle Inflation',
    ],
    videos: [
      {
        title: 'Sensor Fusion & BEV',
        src: 'videos/navfusion-preview.mp4',
        alt: 'Six-camera surround-view and LiDAR bird’s-eye view sensor fusion',
        description:
          'Geometric surround-view BEV generation and camera-LiDAR sensor fusion.',
      },
      {
        title: 'Occupancy Inflation',
        src: 'videos/navfusion-occupancy-inflation.mp4',
        alt: 'LiDAR occupancy grid and inflated planning occupancy comparison',
        description:
          'LiDAR-based occupancy mapping and obstacle inflation with a requested radius of 1.50 m and an effective radius of 1.60 m.',
      },
    ],
    github: 'https://github.com/Akshattt/NavFusion',
  },
  {
    id: '02',
    title: 'Camera to BEV',
    category: 'Computer Vision',
    description:
      'Deep learning-based transformation of camera observations into a bird’s-eye view representation for spatial perception and autonomous navigation.',
    technologies: [
      'Python',
      'Computer Vision',
      'Deep Learning',
      'Cam2BEV',
    ],
    video: 'videos/camera-to-bev.mp4',
    videoAlt: 'Deep learning-based bird’s-eye view generation',
  },
  {
    id: '03',
    title: 'Visual Odometry & SLAM',
    category: 'Localization & Mapping',
    description:
      'Camera motion estimation through feature extraction, feature matching and pose estimation.',
    technologies: ['OpenCV', 'Feature Matching', 'SLAM'],
  },
  {
    id: '04',
    title: 'Structure from Motion',
    category: '3D Reconstruction',
    description:
      'Three-dimensional scene reconstruction from multiple camera observations using feature matching, epipolar geometry, camera pose estimation and triangulation.',
    technologies: [
      'Python',
      'OpenCV',
      'SIFT',
      'RANSAC',
      'Epipolar Geometry',
      'Triangulation',
    ],
    video: 'videos/structure-from-motion.mp4',
    videoAlt: 'Structure from Motion 3D reconstruction demonstration',
  },
  {
    id: '05',
    title: 'Stereo Vision',
    category: 'Depth Estimation',
    description:
      'Estimating scene depth using stereo image rectification, disparity and triangulation.',
    technologies: ['OpenCV', 'Disparity', 'Depth Maps'],
  },
  {
    id: '06',
    title: 'Visual Sensor Fusion',
    category: 'Multi-Sensor Perception',
    description:
      'Camera-LiDAR fusion for object-distance estimation and spatial perception using intrinsic and extrinsic calibration.',
    technologies: [
      'Python',
      'OpenCV',
      'LiDAR',
      'Camera Calibration',
      'Sensor Fusion',
    ],
    image: 'images/sensor-fusion.gif',
    imageAlt:
      'LiDAR-camera sensor fusion with vehicle distance annotations',
  },
];

function ProjectCard({ project }) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);

  // Support projects with either one or multiple videos.
  const activeVideo = project.videos?.[activeVideoIndex];
  const videoSrc = activeVideo?.src || project.video;
  const videoAlt = activeVideo?.alt || project.videoAlt || project.title;

  return (
    <article className="project-card">
      <div className="project-header">
        <span className="project-number">{project.id}</span>
        <span className="category">{project.category}</span>
      </div>

      <h3>{project.title}</h3>

      {project.videos?.length > 1 && (
        <div
          className="video-selector"
          role="group"
          aria-label={`${project.title} demonstrations`}
        >
          {project.videos.map((video, index) => (
            <button
              type="button"
              key={video.src}
              className={`video-selector-button ${
                index === activeVideoIndex ? 'active' : ''
              }`}
              aria-pressed={index === activeVideoIndex}
              onClick={() => setActiveVideoIndex(index)}
            >
              {video.title}
            </button>
          ))}
        </div>
      )}

      {videoSrc ? (
        <div className="project-media video-media">
          <video
            key={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
            aria-label={videoAlt}
          >
            <source
              src={`${import.meta.env.BASE_URL}${videoSrc}`}
              type="video/mp4"
            />
            Your browser does not support video playback.
          </video>
        </div>
      ) : project.image ? (
        <a
          className="project-media"
          href={`${import.meta.env.BASE_URL}${project.image}`}
          target="_blank"
          rel="noreferrer"
        >
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={project.imageAlt || project.title}
            loading="lazy"
            decoding="async"
          />
        </a>
      ) : null}

      {activeVideo?.description && (
        <div className="video-description">
          {activeVideo.description}
        </div>
      )}

      <p>{project.description}</p>

      <div className="technology-list">
        {project.technologies.map((technology) => (
          <span className="technology" key={technology}>
            {technology}
          </span>
        ))}
      </div>

      {project.github && (
        <a
          className="project-link"
          href={project.github}
          target="_blank"
          rel="noreferrer"
        >
          View GitHub Repository →
        </a>
      )}
    </article>
  );
}

function App() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">
          AB<span>.</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a
            href="https://github.com/Akshattt"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="eyebrow">
            ROBOTICS & AUTONOMOUS SYSTEMS
          </div>

          <h1>
            Akshat Bansal<span>.</span>
          </h1>

          <h2>
            Perception. Planning. Autonomy.
          </h2>

          <p>
            Exploring intelligent robotic systems through
            computer vision, sensor fusion, localization,
            motion planning and industrial automation.
          </p>

          <div className="hero-buttons">
            <a className="primary-button" href="#projects">
              Explore Projects
            </a>

            <a
              className="secondary-button"
              href="https://github.com/Akshattt"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="eyebrow">
            ENGINEERING PORTFOLIO
          </div>

          <h2>Selected Projects</h2>

          <p className="section-description">
            Technical implementations, mathematical concepts
            and experimental results in robotics and
            autonomous systems.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
              />
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="eyebrow">ABOUT ME</div>

          <h2>Engineering Intelligent Systems</h2>

          <p>
            My background is in robotics engineering, with
            interests in autonomous navigation, computer
            vision, industrial automation and intelligent
            robotic systems.
          </p>

          <p>
            This portfolio documents my technical projects,
            implementation methodologies and experimental
            results.
          </p>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Akshat Bansal</p>
        <p>Robotics & Autonomous Systems</p>
      </footer>
    </>
  );
}

export default App;