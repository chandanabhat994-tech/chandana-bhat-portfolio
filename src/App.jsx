import { useEffect, useRef, useState } from "react";
import { motion as Motion, useMotionValue, useSpring } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaFileLines,
  FaLocationDot,
  FaArrowUpRightFromSquare,
  FaBrain,
  FaCode,
  FaCloud,
  FaLayerGroup,
  FaPython,
  FaJs,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaDatabase,
  FaAws,
  FaDocker,
  FaGitAlt,
  FaTerminal,
  FaEye,
  FaChartLine,
  FaMicrochip,
  FaServer,
  FaBars,
  FaXmark,
} from "react-icons/fa6";

function SparkleIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
    </svg>
  );
}

function LaurelIcon({ className = "w-10 h-10" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 38C10 34 7 25 10 15" />
      <path d="M30 38C38 34 41 25 38 15" />
      <path d="M14 33C10 31 9 27 12 25C15 27 16 30 14 33Z" />
      <path d="M11 25C8 22 8 18 12 17C14 19 14 23 11 25Z" />
      <path d="M12 17C10 14 11 10 15 10C16 13 15 16 12 17Z" />
      <path d="M34 33C38 31 39 27 36 25C33 27 32 30 34 33Z" />
      <path d="M37 25C40 22 40 18 36 17C34 19 34 23 37 25Z" />
      <path d="M36 17C38 14 37 10 33 10C32 13 33 16 36 17Z" />
      <circle cx="24" cy="23" r="4" />
    </svg>
  );
}

function BotanicalAccent() {
  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      className="w-28 md:w-36 h-auto text-[#C48F84]/60 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M25 170C42 128 65 82 115 24"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M52 118C32 108 26 88 38 78C50 86 58 102 52 118Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M72 86C94 82 106 94 100 108C86 108 74 98 72 86Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M90 56C72 46 70 28 84 20C96 28 98 44 90 56Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="116" cy="22" r="3" fill="currentColor" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function NeuralPolyhedron3D() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const size = 210;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Golden ratio icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];
    const outerVerts = rawVerts.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    // Connect edges where distance <= ~1.1
    const outerEdges = [];
    for (let i = 0; i < outerVerts.length; i++) {
      for (let j = i + 1; j < outerVerts.length; j++) {
        const d = Math.hypot(
          outerVerts[i][0] - outerVerts[j][0],
          outerVerts[i][1] - outerVerts[j][1],
          outerVerts[i][2] - outerVerts[j][2]
        );
        if (d < 1.15) outerEdges.push([i, j]);
      }
    }

    // Inner octahedron core
    const coreVerts = [
      [0.48, 0, 0],
      [-0.48, 0, 0],
      [0, 0.48, 0],
      [0, -0.48, 0],
      [0, 0, 0.48],
      [0, 0, -0.48],
    ];
    const coreEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [2, 5], [3, 4], [3, 5],
    ];

    let angleY = 0.4;
    let angleX = 0.35;
    let frameId = 0;

    function project([vx, vy, vz], ax, ay, radius) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;

      const fov = 3.2;
      const scale = fov / (fov - z2);
      return {
        x: size / 2 + x1 * radius * scale,
        y: size / 2 + y2 * radius * scale,
        z: z2,
      };
    }

    function render() {
      ctx.clearRect(0, 0, size, size);

      if (pointerRef.current.active) {
        angleY += pointerRef.current.x * 0.03;
        angleX += pointerRef.current.y * 0.025;
      } else {
        angleY += 0.007;
        angleX += 0.003;
      }

      const projectedOuter = outerVerts.map((v) =>
        project(v, angleX, angleY, 72)
      );
      const projectedCore = coreVerts.map((v) =>
        project(v, -angleX * 0.8, -angleY * 1.2, 72)
      );

      // Draw outer edges
      for (const [i, j] of outerEdges) {
        const a = projectedOuter[i];
        const b = projectedOuter[j];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.18, Math.min(0.85, 0.45 + depth * 0.35));
        ctx.strokeStyle = `rgba(92, 58, 63, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw inner core edges
      for (const [i, j] of coreEdges) {
        const a = projectedCore[i];
        const b = projectedCore[j];
        ctx.strokeStyle = "rgba(196, 143, 132, 0.75)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw outer vertices
      for (const p of projectedOuter) {
        const r = Math.max(1.8, 2.8 + p.z * 1.1);
        const alpha = Math.max(0.35, Math.min(1, 0.65 + p.z * 0.35));
        ctx.fillStyle = `rgba(43, 17, 21, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(214, 169, 157, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      frameId = requestAnimationFrame(render);
    }

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: (e.clientX - rect.left) / rect.width - 0.5,
            y: (e.clientY - rect.top) / rect.height - 0.5,
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        className="w-[210px] h-[210px] cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D neural polyhedron"
      />
      <p className="mt-1 text-[9px] tracking-[0.26em] uppercase text-[#8E5A52]">
        Interactive 3D · Hover to Steer
      </p>
    </div>
  );
}

function BacklitCursor() {
  const [visible, setVisible] = useState(false);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 600, damping: 32, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 600, damping: 32, mass: 0.2 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <Motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
        background:
          "radial-gradient(circle, rgba(214, 169, 157, 0.52) 0%, rgba(196, 143, 132, 0.22) 38%, transparent 66%)",
      }}
      className="hidden md:block fixed top-0 left-0 w-[44px] h-[44px] rounded-full pointer-events-none z-40 transition-opacity duration-200"
    />
  );
}

function getTechIcon(name) {
  const key = name.toLowerCase();
  if (key.includes("python")) return <FaPython />;
  if (key.includes("javascript") || key.includes("typescript")) return <FaJs />;
  if (key === "java") return <FaJava />;
  if (key.includes("react")) return <FaReact />;
  if (key.includes("html")) return <FaHtml5 />;
  if (key.includes("css") || key.includes("tailwind")) return <FaCss3Alt />;
  if (key.includes("node") || key.includes("express")) return <FaNodeJs />;
  if (
    key.includes("sql") ||
    key.includes("mongo") ||
    key.includes("dbms")
  ) {
    return <FaDatabase />;
  }
  if (key.includes("aws")) return <FaAws />;
  if (key.includes("docker")) return <FaDocker />;
  if (key === "git") return <FaGitAlt />;
  if (key.includes("github")) return <FaGithub />;
  if (key.includes("vision") || key.includes("yolo") || key.includes("opencv")) {
    return <FaEye />;
  }
  if (key.includes("pandas") || key.includes("matplotlib")) {
    return <FaChartLine />;
  }
  if (
    key.includes("tensor") ||
    key.includes("scikit") ||
    key.includes("nlp") ||
    key.includes("gemini") ||
    key.includes("ml")
  ) {
    return <FaBrain />;
  }
  if (key.includes("fastapi") || key.includes("flask") || key.includes("render")) {
    return <FaServer />;
  }
  if (key.includes("vercel") || key.includes("streamlit")) {
    return <FaCloud />;
  }
  if (key.includes("operating")) return <FaMicrochip />;
  if (key === "c") return <FaTerminal />;
  return <FaCode />;
}

function App() {
  const [activeStackTab, setActiveStackTab] = useState("ALL");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("work");
  const linkedinUrl = "https://www.linkedin.com/in/chandana-bhat994";
  const githubUrl = "https://github.com/chandanabhat994-tech";
  const resumeUrl = "/Chandana_Resume.pdf";
  const email = "chandanabhat994@gmail.com";

  const navItems = [
    { id: "work", label: "Work" },
    { id: "about", label: "Interests" },
    { id: "education", label: "Education" },
    { id: "stack", label: "Tech Stack" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const ids = ["work", "about", "education", "stack", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const featuredProjects = [
    {
      title: "HazardLens",
      subtitle: "AI WORKPLACE SAFETY SYSTEM",
      stack: "YOLOv8 · ByteTrack · FastAPI · Next.js",
      year: "2026",
      metric: "96.4% Precision",
      image: "/projects/hazardlens.jpg",
      desc: "Dual-model computer vision pipeline for real-time PPE compliance, polygon zone intrusion detection, and incident analytics.",
      demo: "https://hazardlensgit-iafe7taujegjrprqpj8g8a.streamlit.app/",
      repo: "https://github.com/chandanabhat994-tech/HazardLens",
    },
    {
      title: "NIDS",
      subtitle: "NETWORK INTRUSION DETECTION",
      stack: "Python · Flask · Scikit-learn · Pandas",
      year: "2025",
      metric: "NSL-KDD Classifier",
      image: "/projects/nids.jpg",
      desc: "ML-powered network traffic classifier detecting DoS, Probe, R2L, and U2R threats through a live Flask inference web app.",
      demo: "https://nids-qf5t.onrender.com",
      repo: "https://github.com/chandanabhat994-tech/NIDS",
    },
    {
      title: "CodeXplain Hub",
      subtitle: "AI CODE EXPLAINER & DEBUGGER",
      stack: "Python · Streamlit · Google GenAI SDK",
      year: "2025",
      metric: "6-Language Translator",
      image: "/projects/codexplain.jpg",
      desc: "Developer workspace turning raw code into line-by-line breakdowns, automated bug fixes, complexity ratings, and Markdown reports.",
      demo: "https://codexplain.streamlit.app/",
      repo: "https://github.com/chandanabhat994-tech/CodeXplain",
    },
    {
      title: "MerchantPulse AI",
      subtitle: "AGENTIC PAYMENT INVESTIGATOR",
      stack: "AI Agents · JavaScript · Render",
      year: "2026",
      metric: "Policy-Aware Agent",
      image: "/projects/merchantpulse.jpg",
      desc: "Investigates payment issues—missing transactions, refunds, and risk holds—acts within policy, and verifies outcomes with safe retries.",
      demo: "https://merchantpulse.onrender.com",
      repo: "https://github.com/chandanabhat994-tech/merchantpulse",
    },
    {
      title: "DuoTrip",
      subtitle: "AI TRAVEL PLANNER",
      stack: "JavaScript · AI · Vercel",
      year: "2026",
      metric: "Shared Itineraries",
      image: "/projects/duotrip.jpg",
      desc: "AI-powered travel planner for two users that matches shared preferences to recommend destinations, itineraries, and budget-aware trip options.",
      demo: "https://duotrip-ai-travel-planner.vercel.app",
      repo: "https://github.com/chandanabhat994-tech/duotrip-ai-travel-planner",
    },
    {
      title: "EventSync",
      subtitle: "EVENT MANAGEMENT PLATFORM",
      stack: "JavaScript · Web App · GitHub",
      year: "2026",
      metric: "Centralized Planning",
      image: "/projects/eventsync.jpg",
      desc: "Collaborative event management platform designed to simplify event planning, coordination, and participant management through a centralized system.",
      repo: "https://github.com/chandanabhat994-tech/EventSync",
    },
    {
      title: "FindMeds",
      subtitle: "MEDICINE FINDER WEB APP",
      stack: "JavaScript · Vercel",
      year: "2026",
      metric: "Live on Vercel",
      image: "/projects/findmeds.jpg",
      desc: "JavaScript web application deployed on Vercel for discovering and locating medicines.",
      demo: "https://findmeds-delta.vercel.app",
      repo: "https://github.com/chandanabhat994-tech/findmeds",
    },
    {
      title: "Food Security Analyzer",
      subtitle: "RISK PREDICTION SYSTEM",
      stack: "Python · Machine Learning · Streamlit",
      year: "2026",
      metric: "ML Risk Prediction",
      image: "/projects/foodsecurity.jpg",
      desc: "AI-based Food Security Risk Prediction using Machine Learning and Streamlit to analyze and forecast food security patterns.",
      demo: "https://food-security-pattern-analyzer.streamlit.app/",
      repo: "https://github.com/chandanabhat994-tech/food-security-pattern-analyzer",
    },
  ];

  const capabilities = [
    {
      icon: <FaBrain className="w-4 h-4" />,
      title: "AI & MACHINE LEARNING",
      desc: "Designing practical computer vision, NLP, and predictive modeling pipelines with YOLOv8, TensorFlow, and Scikit-learn.",
    },
    {
      icon: <FaCode className="w-4 h-4" />,
      title: "FULL STACK DEVELOPMENT",
      desc: "Building responsive, scalable web applications using React.js, Next.js, FastAPI, Flask, Node.js, and relational/NoSQL databases.",
    },
    {
      icon: <FaCloud className="w-4 h-4" />,
      title: "CLOUD & DEPLOYMENT",
      desc: "Shipping production-ready applications and ML inference services with AWS, Docker, Vercel, Render, and Git workflows.",
    },
    {
      icon: <FaLayerGroup className="w-4 h-4" />,
      title: "UI / UX & INTERACTIVE SYSTEMS",
      desc: "Crafting refined, user-centric interfaces and data-driven developer tools with Tailwind CSS and Streamlit.",
    },
  ];

  const workExperience = [
    {
      company: "Archelos Intelsense Technologies Pvt Ltd",
      role: "Generative AI & ML Intern",
      period: "Jan 2025 – Apr 2025 · 3 Months",
      highlights: [
        "Contributed to ML and AI-driven cybersecurity projects, spanning end-to-end data preprocessing, feature engineering, model development, and performance evaluation.",
        "Built and prototyped AI-driven applications, applying machine learning techniques to real-world threat detection and security use cases.",
        "Collaborated on iterative model tuning and validation workflows to improve reliability on security datasets.",
      ],
      tags: ["Python", "Machine Learning", "Cybersecurity", "Data Preprocessing", "Model Evaluation"],
    },
  ];

  const education = [
    {
      institution: "PES UNIVERSITY, BENGALURU",
      degree: "Master of Computer Applications (MCA)",
      detail: "Specialization: AIML & Cloud Essentials",
      period: "2025 – 2027 (Ongoing)",
    },
    {
      institution: "JSS COLLEGE FOR WOMEN, MYSURU",
      degree: "Bachelor of Computer Applications (BCA)",
      detail: "CGPA: 9.08",
      period: "2022 – 2025",
    },
  ];

  const techStack = [
    {
      category: "LANGUAGES",
      items: ["Python", "JavaScript", "SQL", "C", "Java"],
    },
    {
      category: "FRONTEND",
      items: ["React.js", "Next.js / TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      category: "BACKEND & DATABASES",
      items: [
        "FastAPI",
        "Flask",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "SQLite",
      ],
    },
    {
      category: "AI / ML & DATA",
      items: [
        "Computer Vision",
        "YOLOv8",
        "TensorFlow",
        "Scikit-learn",
        "OpenCV",
        "NLP",
        "Gemini API / GenAI SDK",
        "Pandas",
        "Matplotlib",
      ],
    },
    {
      category: "CLOUD & DEVOPS",
      items: ["AWS", "Docker", "Git", "GitHub", "Vercel", "Render", "Streamlit"],
    },
    {
      category: "CORE CONCEPTS",
      items: ["DBMS", "ML Fundamentals", "OOPS", "Operating Systems"],
    },
  ];

  return (
    <div
      id="top"
      className="min-h-screen bg-[#EFE3DA] text-[#2E1418] selection:bg-[#3A171C] selection:text-[#F6EFEA] relative"
    >
      <BacklitCursor />
      {/* Top Editorial Masthead */}
      <header className="sticky top-0 z-50 bg-[#EFE3DA]/90 backdrop-blur-md border-b border-[#D8C1B8]/70">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-3.5 flex items-center justify-between gap-4">
          {/* Monogram Emblem */}
          <a
            href="#top"
            className="group inline-flex items-center gap-2.5 text-[#2E1418]"
          >
            <span className="w-9 h-9 rounded-full border border-[#9A5E54] bg-[#FBF7F4] flex items-center justify-center font-editorial text-sm font-bold tracking-wider text-[#140507] shadow-[0_0_0_2px_#EFE3DA,0_0_0_3px_rgba(154,94,84,0.4)] group-hover:bg-[#2B1115] group-hover:text-[#F6EFEA] transition-colors duration-300">
              CB
            </span>
            <SparkleIcon className="w-2.5 h-2.5 text-[#7A3E44] group-hover:rotate-45 transition-transform duration-300" />
          </a>

          {/* Pill Navigation with Scroll-Spy */}
          <nav className="hidden md:flex items-center gap-1 rounded-full border border-[#B89289] bg-[#FBF7F4]/95 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1B080B] shadow-[0_6px_20px_rgba(46,20,24,0.07)]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-[#2B1115] text-[#F6EFEA] shadow-sm"
                      : "hover:bg-[#EADBD4] hover:text-[#140507]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            {/* Resume Pill CTA */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B1115] text-[#F6EFEA] text-[11px] font-semibold tracking-[0.2em] uppercase hover:bg-[#461C22] hover:shadow-md transition-all duration-300"
            >
              <FaFileLines className="w-3 h-3 text-[#D6A99D]" />
              <span>Resume</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-9 h-9 rounded-full border border-[#9A5E54] bg-[#FBF7F4] flex items-center justify-center text-[#140507] hover:bg-[#2B1115] hover:text-[#F6EFEA] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <FaXmark className="w-4 h-4" />
              ) : (
                <FaBars className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-[#D8C1B8] bg-[#FBF7F4]/98 px-6 py-4 flex flex-col gap-2 text-xs font-semibold tracking-[0.2em] uppercase">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-full transition-colors ${
                    isActive
                      ? "bg-[#2B1115] text-[#F6EFEA]"
                      : "text-[#1B080B] hover:bg-[#EADBD4]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pt-6 pb-16 md:pb-20 relative overflow-hidden">
        {/* Status Pill + Giant Editorial Masthead */}
        <Motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 pt-2 md:pt-4"
        >
          <div className="flex justify-center md:justify-start mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#C48F84]/70 bg-[#FBF7F4] text-[10px] tracking-[0.22em] uppercase text-[#3D1D22] font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#7A3E44] animate-pulse" />
              <span>Available for Opportunities</span>
            </span>
          </div>

          <h1 className="font-editorial text-[#2E1418] text-center md:text-left leading-[1.04]">
            <span className="block text-[clamp(1.5rem,3vw,2.25rem)] font-normal italic text-[#6E4E52] mb-1">
              Hey, I&apos;m
            </span>
            <span className="block text-[clamp(2.75rem,6.5vw,5.25rem)] font-bold tracking-[0.015em] text-[#2E1418]">
              Chandana Bhat
            </span>
          </h1>
        </Motion.div>

        {/* Hero 2-Column Editorial Split */}
        <div className="grid md:grid-cols-12 gap-10 items-center mt-6 md:mt-4 relative">
          {/* Left Column */}
          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="md:col-span-6 relative z-10 pt-2 md:pt-4"
          >
            <p className="text-sm md:text-base tracking-[0.24em] uppercase text-[#140507] font-bold">
              AIML &amp; Full Stack Developer
            </p>
            <p className="mt-2 text-xs md:text-sm tracking-[0.22em] uppercase text-[#140507] font-semibold">
              Bengaluru, India
            </p>

            {/* Ornamental Rule */}
            <div className="my-5 flex items-center gap-3 text-[#C48F84] max-w-xs">
              <div className="h-px flex-1 bg-[#D8C1B8]" />
              <SparkleIcon className="w-2.5 h-2.5" />
              <div className="h-px flex-1 bg-[#D8C1B8]" />
            </div>

            <p className="font-editorial text-xl md:text-[23px] leading-[1.55] text-[#2E1418] max-w-xl font-normal">
              I create elegant digital experiences with a strong focus on clean
              design, thoughtful interaction, and meaningful technical work. I
              enjoy combining web development with AI/ML to build projects that
              are visually appealing and practically useful.
            </p>

            {/* Editorial Action Links + Quick Social Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="px-6 py-2.5 bg-[#2B1115] text-[#F6EFEA] text-xs tracking-[0.2em] uppercase hover:bg-[#461C22] transition-colors"
              >
                Explore Work
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 border border-[#C48F84] text-[#2E1418] text-xs tracking-[0.2em] uppercase hover:bg-[#EADBD4] transition-colors inline-flex items-center gap-2"
              >
                <FaFileLines className="w-3 h-3 text-[#8E5A52]" />
                View Resume
              </a>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border border-[#C48F84] bg-[#FBF7F4] flex items-center justify-center text-[#2E1418] hover:bg-[#2B1115] hover:text-[#F6EFEA] hover:border-[#2B1115] transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-[#C48F84] bg-[#FBF7F4] flex items-center justify-center text-[#2E1418] hover:bg-[#2B1115] hover:text-[#F6EFEA] hover:border-[#2B1115] transition-colors"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-[#C48F84] bg-[#FBF7F4] flex items-center justify-center text-[#2E1418] hover:bg-[#2B1115] hover:text-[#F6EFEA] hover:border-[#2B1115] transition-colors"
                >
                  <FaEnvelope className="w-4 h-4" />
                </a>
              </div>
            </div>
          </Motion.div>

          {/* Right Column: Arched Burgundy Portrait + Ambient Glow */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="md:col-span-6 flex justify-center md:justify-end relative md:-mt-10"
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-[400px] md:h-[400px]">
              {/* Soft Rose-Gold Ambient Glow */}
              <div className="absolute -inset-8 rounded-full bg-gradient-to-tr from-[#D6A99D]/40 via-[#C48F84]/25 to-transparent blur-3xl pointer-events-none" />

              {/* Botanical line art */}
              <div className="hidden sm:block absolute -right-8 top-6 z-20 pointer-events-none">
                <BotanicalAccent />
              </div>

              {/* Deep burgundy circle with rose-gold ring */}
              <div className="w-full h-full rounded-full burgundy-texture p-2.5 shadow-[0_24px_60px_rgba(43,17,21,0.22)] ring-1 ring-[#D6A99D]/70 relative overflow-hidden">
                <div className="w-full h-full rounded-full overflow-hidden border border-[#D6A99D]/50">
                  <img
                    src="/profile.jpeg"
                    alt="Chandana Bhat"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Motion.div>
        </div>
      </section>

      {/* Featured Work Section (Deep Burgundy Band) */}
      <section
        id="work"
        className="burgundy-texture text-[#F6EFEA] py-16 md:py-24 px-6 md:px-12 border-y border-[#5B2B32]"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Title with Flanking Rules */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="h-px w-12 md:w-28 bg-[#D6A99D]/40" />
            <SparkleIcon className="w-3 h-3 text-[#D6A99D]" />
            <h2 className="font-editorial text-2xl md:text-3xl tracking-[0.22em] uppercase text-[#F6EFEA] font-normal">
              Featured Work
            </h2>
            <SparkleIcon className="w-3 h-3 text-[#D6A99D]" />
            <div className="h-px w-12 md:w-28 bg-[#D6A99D]/40" />
          </div>

          {/* 4-Column Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredProjects.map((project, idx) => (
              <Motion.div
                key={project.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group flex flex-col h-full border border-[#D6A99D]/75 bg-[#EFE3DA] text-[#2E1418] hover:bg-[#F6EFEA] hover:border-[#F6EFEA] hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(20,5,8,0.45)] transition-all duration-500"
              >
                {/* Clean Gallery-Framed Image Preview */}
                <a
                  href={project.demo || project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="relative aspect-[4/3] overflow-hidden p-2.5 pb-0 block"
                >
                  <div className="relative w-full h-full overflow-hidden border border-[#C48F84]/60 bg-[#2B1115]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover brightness-95 contrast-105 sepia-[10%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1115]/75 via-transparent to-[#2B1115]/20" />

                    {/* Subtle Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 bg-[#2B1115]/90 backdrop-blur-sm border border-[#D6A99D]/60 text-[9px] tracking-[0.18em] uppercase text-[#FBF7F4]">
                        {project.metric}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#2B1115]/90 backdrop-blur-sm border border-[#D6A99D]/60 flex items-center justify-center text-[#FBF7F4] group-hover:bg-[#EFE3DA] group-hover:text-[#2B1115] transition-colors">
                        <FaArrowUpRightFromSquare className="w-2.5 h-2.5" />
                      </span>
                    </div>
                  </div>
                </a>

                {/* High-Contrast Editorial Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between text-center">
                  <div>
                    <h3 className="font-editorial text-2xl tracking-[0.08em] uppercase text-[#140507] font-bold">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[#7A3E44] font-semibold">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#3D1D22]">
                      {project.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C48F84]/45">
                    <p className="text-[11px] tracking-wide text-[#5C3A3F] font-medium">
                      {project.stack}
                    </p>

                    {/* Dual Live Demo & GitHub Links */}
                    <div className="mt-3.5 flex items-center justify-center gap-2.5">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B1115] text-[10px] tracking-[0.16em] uppercase text-[#F6EFEA] hover:bg-[#4A1F25] transition-colors"
                        >
                          <span>Live Demo</span>
                          <FaArrowUpRightFromSquare className="w-2.5 h-2.5 text-[#D6A99D]" />
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#9A5E54] text-[10px] tracking-[0.16em] uppercase text-[#2B1115] font-semibold hover:bg-[#2B1115] hover:text-[#F6EFEA] transition-colors"
                        >
                          <FaGithub className="w-3 h-3" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests & Work Experience Split (Cream Section) */}
      <section id="about" className="max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid md:grid-cols-11 gap-10 md:gap-6 items-stretch">
          {/* Left Column: Interests */}
          <Motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-[#D8C1B8]" />
              <h2 className="font-editorial font-bold text-xl md:text-2xl tracking-[0.2em] uppercase text-[#140507] [-webkit-text-stroke:0.45px_currentColor]">
                Interests
              </h2>
              <div className="h-px flex-1 bg-[#D8C1B8]" />
            </div>

            <div className="flex-1 border border-[#D8C1B8] bg-[#FBF7F4] p-6 md:p-7 flex flex-col justify-between space-y-6">
              {capabilities.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border border-[#C48F84] bg-[#EFE3DA] flex items-center justify-center text-[#7A3E44] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#2E1418]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#6E4E52] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Motion.div>

          {/* Center Vertical Hairline Divider */}
          <div className="hidden md:flex md:col-span-1 flex-col items-center justify-center self-stretch py-6">
            <div className="w-px flex-1 bg-[#D8C1B8]" />
            <SparkleIcon className="w-3 h-3 text-[#C48F84] my-3" />
            <div className="w-px flex-1 bg-[#D8C1B8]" />
          </div>

          {/* Right Column: Work Experience */}
          <Motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-5 flex flex-col"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 bg-[#D8C1B8]" />
              <h2 className="font-editorial font-bold text-xl md:text-2xl tracking-[0.2em] uppercase text-[#140507] [-webkit-text-stroke:0.45px_currentColor]">
                Work Experience
              </h2>
              <div className="h-px flex-1 bg-[#D8C1B8]" />
            </div>

            <div className="flex-1 flex flex-col">
              {workExperience.map((exp) => (
                <div
                  key={exp.company}
                  className="flex-1 border border-[#D8C1B8] bg-[#FBF7F4] p-6 md:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.2em] uppercase text-[#6E352F] font-semibold">
                      <span>Internship</span>
                      <span>{exp.period}</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-bold text-[#140507]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-xs tracking-[0.16em] uppercase text-[#7A3E44] font-semibold">
                      {exp.company}
                    </p>

                    <ul className="mt-5 space-y-3.5 text-sm text-[#3D1D22] leading-relaxed">
                      {exp.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <SparkleIcon className="w-2.5 h-2.5 text-[#9A5E54] shrink-0 mt-1.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5D3CC] flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase border border-[#D8C1B8] bg-[#EFE3DA] text-[#2E1418] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Motion.div>
        </div>

        {/* Dedicated Education Section */}
        <div id="education" className="mt-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-[#D8C1B8]" />
            <SparkleIcon className="w-2.5 h-2.5 text-[#C48F84]" />
            <h2 className="font-editorial font-bold text-xl md:text-2xl tracking-[0.2em] uppercase text-[#140507] [-webkit-text-stroke:0.45px_currentColor] text-center">
              Education
            </h2>
            <SparkleIcon className="w-2.5 h-2.5 text-[#C48F84]" />
            <div className="h-px flex-1 bg-[#D8C1B8]" />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="border border-[#D8C1B8] bg-[#FBF7F4] p-7 relative"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] tracking-[0.22em] uppercase text-[#6E352F] font-semibold mb-2">
                  <span>{edu.institution}</span>
                  <span>{edu.period}</span>
                </div>
                <h3 className="font-editorial text-2xl text-[#2E1418] font-semibold">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm text-[#6E4E52]">{edu.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Technical Stack Studio */}
        <div id="stack" className="mt-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px flex-1 bg-[#8E625A]" />
            <SparkleIcon className="w-3 h-3 text-[#5C242B]" />
            <h2 className="font-editorial font-bold text-2xl md:text-3xl tracking-[0.2em] uppercase text-[#140507] [-webkit-text-stroke:0.55px_currentColor] text-center">
              Technical Stack &amp; Core Tools
            </h2>
            <SparkleIcon className="w-3 h-3 text-[#5C242B]" />
            <div className="h-px flex-1 bg-[#8E625A]" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Pedestal: Interactive 3D Neural Polyhedron */}
            <div className="lg:col-span-4 border border-[#B89289] bg-[#FBF7F4] p-6 flex flex-col items-center justify-between text-center">
              <div className="w-full flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#3D1D22] font-semibold">
                <span>06 Domains</span>
                <span>35+ Tools</span>
              </div>

              <div className="my-4">
                <NeuralPolyhedron3D />
              </div>

              <p className="font-editorial italic text-base text-[#2E1418] font-medium leading-snug">
                Full-stack architecture paired with machine learning &amp; cloud
                deployment.
              </p>
            </div>

            {/* Right Interactive Stack Explorer */}
            <div className="lg:col-span-8 border border-[#B89289] bg-[#FBF7F4]/90 p-6 md:p-8 flex flex-col justify-between">
              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-2 pb-6 border-b border-[#D8C1B8]">
                {["ALL", ...techStack.map((g) => g.category)].map((tab) => {
                  const isActive = activeStackTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveStackTab(tab)}
                      className={`px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase font-semibold transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#2B1115] text-[#F6EFEA] shadow-sm"
                          : "border border-[#B89289] bg-[#F6EFEA] text-[#2E1418] hover:border-[#2B1115] hover:bg-[#EADBD4]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Filtered Tech Pills with Icons */}
              <div className="pt-6 flex-1 flex flex-wrap content-start gap-3">
                {(activeStackTab === "ALL"
                  ? techStack.flatMap((g) =>
                      g.items.map((item) => ({
                        name: item,
                        category: g.category,
                      }))
                    )
                  : techStack
                      .filter((g) => g.category === activeStackTab)
                      .flatMap((g) =>
                        g.items.map((item) => ({
                          name: item,
                          category: g.category,
                        }))
                      )
                ).map((tech) => (
                  <Motion.div
                    key={`${tech.category}-${tech.name}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#B89289] bg-[#F6EFEA] text-[#140507] text-xs font-semibold tracking-wide hover:bg-[#2B1115] hover:text-[#F6EFEA] hover:border-[#2B1115] hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span className="text-[#5C242B] group-hover:text-[#D6A99D] text-sm transition-colors">
                      {getTechIcon(tech.name)}
                    </span>
                    <span>{tech.name}</span>
                  </Motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Footer Band (Deep Burgundy) */}
      <footer
        id="contact"
        className="burgundy-texture text-[#F6EFEA] py-14 md:py-16 px-6 md:px-12 border-t border-[#5B2B32]"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 items-center">
          {/* Portrait Circle */}
          <div className="md:col-span-3 flex flex-col items-center">
            <div className="w-40 h-40 rounded-full p-1.5 border border-[#D6A99D]/60 bg-[#1D0A0D]">
              <img
                src="/profile.jpeg"
                alt="Chandana Bhat"
                className="w-full h-full rounded-full object-cover object-top"
              />
            </div>
            <p className="font-signature text-3xl text-[#D6A99D] -mt-4 relative z-10">
              Let&apos;s Connect
            </p>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-9">
            <h2 className="font-editorial text-xl md:text-2xl tracking-[0.18em] uppercase text-[#F6EFEA] mb-6">
              Let&apos;s Create Something Extraordinary
            </h2>

            <div className="grid sm:grid-cols-2 gap-4 text-sm text-[#E3C2B8]">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#D6A99D]/50 flex items-center justify-center shrink-0">
                  <FaEnvelope className="w-3.5 h-3.5 text-[#D6A99D]" />
                </span>
                <span>{email}</span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#D6A99D]/50 flex items-center justify-center shrink-0">
                  <FaLinkedin className="w-3.5 h-3.5 text-[#D6A99D]" />
                </span>
                <span>linkedin.com/in/chandana-bhat994</span>
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <span className="w-8 h-8 rounded-full border border-[#D6A99D]/50 flex items-center justify-center shrink-0">
                  <FaGithub className="w-3.5 h-3.5 text-[#D6A99D]" />
                </span>
                <span>github.com/chandanabhat994-tech</span>
              </a>

              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full border border-[#D6A99D]/50 flex items-center justify-center shrink-0">
                  <FaLocationDot className="w-3.5 h-3.5 text-[#D6A99D]" />
                </span>
                <span>Bengaluru, Karnataka, India</span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#D6A99D]/25 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs tracking-[0.14em] uppercase text-[#D6B4AC]">
                Open to internships, full-time roles &amp; collaborations
              </p>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D6A99D]/60 bg-[#EFE3DA]/10 text-[#F6EFEA] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#EFE3DA] hover:text-[#2B1115] transition-colors"
              >
                <FaFileLines className="w-3.5 h-3.5" />
                <span>View Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Tagline Strip */}
      <div className="bg-[#EFE3DA] py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-4 text-[10px] tracking-[0.3em] uppercase text-[#6E4E52]">
          <div className="h-px w-10 md:w-28 bg-[#D8C1B8]" />
          <SparkleIcon className="w-2.5 h-2.5 text-[#C48F84]" />
          <span>Intelligence. Creativity. Purpose.</span>
          <SparkleIcon className="w-2.5 h-2.5 text-[#C48F84]" />
          <div className="h-px w-10 md:w-28 bg-[#D8C1B8]" />
        </div>
      </div>
    </div>
  );
}

export default App;
