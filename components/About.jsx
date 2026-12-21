"use client";

import { useRef, useState, useMemo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  SiCplusplus,
  SiCss,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { LuBraces, LuBug, LuGauge, LuLink, LuScanLine, LuTestTube, LuTerminal } from "react-icons/lu";
import { skills } from "@/data/siteData";
import ScrollReveal from "@/components/ScrollReveal";

const categories = ["Languages", "Frontend", "Backend", "Databases", "AI / ML", "Testing", "Tools"];

const iconMap = {
  java: LuBraces,
  python: SiPython,
  cpp: SiCplusplus,
  javascript: SiJavascript,
  typescript: SiTypescript,
  sql: SiMysql,
  css: SiCss,
  html: SiHtml5,
  react: SiReact,
  vite: SiVite,
  tailwind: SiTailwindcss,
  recharts: LuGauge,
  node: SiNodedotjs,
  express: SiExpress,
  api: LuLink,
  socket: SiSocketdotio,
  prisma: SiPrisma,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  opencv: SiOpencv,
  yolo: LuScanLine,
  shap: LuGauge,
  lime: LuGauge,
  test: LuTestTube,
  integration: LuLink,
  debug: LuBug,
  postman: SiPostman,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  jupyter: SiJupyter,
  vscode: LuTerminal,
};

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

export default function About() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState("Languages");
  const [selectedSkill, setSelectedSkill] = useState("Java");
  const visibleSkills = skills.filter((skill) => skill.category === category);
  const active = visibleSkills.find((skill) => skill.name === selectedSkill) || visibleSkills[0];
  const layoutValue = useMemo(() => !reduceMotion, [reduceMotion]);

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory);
    const firstSkill = skills.find((skill) => skill.category === nextCategory);
    setSelectedSkill(firstSkill ? firstSkill.name : (skills.find((skill) => skill.category === categories[0])?.name || ""));
  };

  const handleKeyDown = (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    if (!event.target.matches(".skill-option")) return;

    event.preventDefault();
    const buttons = Array.from(sectionRef.current.querySelectorAll(".skill-option"));
    const currentIndex = buttons.indexOf(event.target);
    let offset = 0;
    switch (event.key) {
      case "ArrowDown":
        offset = 2;
        break;
      case "ArrowUp":
        offset = -2;
        break;
      case "ArrowRight":
        offset = 1;
        break;
      case "ArrowLeft":
        offset = -1;
        break;
      default:
        offset = 0;
    }
    const nextIndex = (currentIndex + offset + buttons.length) % buttons.length;
    buttons[nextIndex]?.focus();
  };
  const ActiveIcon = iconMap[active?.icon] || LuBraces;

  return (
    <section
      ref={sectionRef}
      id="skills"
      onKeyDown={handleKeyDown}
      className="skills-section relative isolate scroll-mt-24 overflow-hidden bg-[var(--black)] px-5 py-[var(--section-space)] md:px-8 xl:px-0"
    >
      <div className="skills-ambient pointer-events-none absolute inset-0" />

      <ScrollReveal className="skills-shell relative z-10 mx-auto">
        <header className="skills-header">
          <div>
            <p className="skills-kicker">02 / Capabilities</p>
            <h2 className="skills-title">Skills<span>.</span></h2>
          </div>
          <div className="skills-header-side">
            <p>Technologies &amp; engineering capabilities</p>
            <span><i aria-hidden="true" /> {skills.length} skills indexed</span>
          </div>
        </header>

        <div className="skills-layout">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.name}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
              className="skills-feature card"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="skills-feature-top">
                <span>Selected capability</span>
                <span>{formatIndex(skills.findIndex((skill) => skill.name === active.name) + 1)} / {formatIndex(skills.length)}</span>
              </div>
              <div className="skills-feature-icon">
                <ActiveIcon aria-hidden="true" />
              </div>
              <p className="skills-feature-category">{active.category}</p>
              <h3 className="skills-feature-name">{active.name}</h3>
              <p className="skills-feature-description">{active.description}</p>
              <div className="skills-feature-footer">
                <span>Portfolio stack</span>
                <span className="skills-feature-status"><i aria-hidden="true" /> Active</span>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="skills-browser card">
            <div className="skills-browser-heading">
              <div>
                <p className="skills-browser-kicker">Explore by discipline</p>
                <h3>Technology stack</h3>
              </div>
              <span>{formatIndex(visibleSkills.length)} skills</span>
            </div>

            <div className="skills-categories" role="group" aria-label="Filter skills by category">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => selectCategory(item)}
                  aria-pressed={category === item}
                  className={`skills-category ${category === item ? "is-active" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="skills-list" role="group" aria-label={`${category} skills`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleSkills.map((skill, index) => {
                  const SkillIcon = iconMap[skill.icon] || LuBraces;
                  const isSelected = active.name === skill.name;
                  // Shared handler for selecting a skill
                  const handleSelectSkill = () => {
                    if (!isSelected) setSelectedSkill(skill.name);
                  };

                  return (
                    <motion.button
                      key={`${category}-${skill.name}`}
                      type="button"
                      layout={!reduceMotion}
                      onClick={handleSelectSkill}
                      aria-pressed={isSelected}
                      className={`skill-option ${isSelected ? "is-selected" : ""}`}
                    >
                      <span className="skill-option-icon" aria-hidden="true">
                        <SkillIcon />
                      </span>
                      <span className="skill-option-name">{skill.name}</span>
                      <span className="skill-option-arrow" aria-hidden="true">↗</span>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}