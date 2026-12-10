"use client";

import React from "react";
import { motion } from "framer-motion";
import { AuroraText } from "../atoms";
import { StickyScroll } from "../molecules";
import {
  SiAmazonwebservices,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { FiGithub } from "react-icons/fi";

const Projects = () => {
  const content = [
    {
      title: "AI-Powered Load Optimization Advisor",
      shortSummary:
        "An agentic AI solution for automating pre-shift dispatch planning, vehicle allocation, and logistics load optimization.",
      description: [
        "Designed an LLM-powered tool-calling agent with LangFlow and OpenAI APIs to automate complex planning workflows.",
        "Integrated a custom Python optimization solver for LIFO sequencing, cubic utilization, and axle-weight constraints.",
        "Combined natural-language interaction with deterministic optimization to support operational decision-making.",
        "Reduced fleet requirements by 10-15% and shortened manual planning time from hours to seconds.",
      ],
      tagline: "Agentic AI for smarter logistics planning",
      techs: [
        { title: "LangFlow", icon: <SiOpenai /> },
        { title: "OpenAI", icon: <SiOpenai /> },
        { title: "Python", icon: <SiPython /> },
        { title: "Tool Calling", icon: <SiOpenai /> },
      ],
      projectImage: "/portfolio.png",
      backgroundColors: [
        "rgb(35, 24, 100)",
        "rgb(70, 55, 190)",
        "rgb(135, 120, 245)",
        "rgb(210, 205, 255)",
        "rgb(245, 244, 255)",
      ],
      liveURL: "#",
      githubURL: "#",
    },
    {
      title: "Inventory Management System",
      shortSummary:
        "An enterprise retail solution for real-time inventory tracking, customizable counting workflows, and audit operations.",
      description: [
        "Built a React application with controlled forms and Redux Toolkit state management for inventory workflows.",
        "Implemented dynamic count workflows and protected React Router routes for role-based access control.",
        "Improved performance with React.lazy code splitting, memoization, and list virtualization for large datasets.",
        "Debugged data synchronization and rendering issues across modules to improve application stability.",
      ],
      tagline: "Reliable inventory workflows for enterprise retail",
      techs: [
        { title: "React", icon: <SiReact /> },
        { title: "TypeScript", icon: <SiTypescript /> },
        { title: "Redux Toolkit", icon: <SiReact /> },
        { title: "Protected Routing", icon: <SiReact /> },
      ],
      projectImage: "/localsearch.png",
      backgroundColors: [
        "rgb(24, 70, 120)",
        "rgb(40, 120, 210)",
        "rgb(120, 190, 255)",
        "rgb(190, 225, 255)",
        "rgb(240, 248, 255)",
      ],
      liveURL: "#",
      githubURL: "#",
    },
    {
      title: "Educational Platform",
      shortSummary:
        "A real-time EdTech platform for live assessments, interactive polling, course management, and learning progress.",
      description: [
        "Architected a responsive React frontend with modular components and WebSocket-powered live polling and assessments.",
        "Built content management workflows with drag-and-drop interactions, rich-text editing, and media uploads.",
        "Integrated secure Node.js REST APIs for authentication, course management, and progress tracking.",
        "Added PostgreSQL-backed services and progressive web app capabilities for offline learning support.",
      ],
      tagline: "Real-time learning experiences that scale",
      techs: [
        { title: "React", icon: <SiReact /> },
        { title: "TypeScript", icon: <SiTypescript /> },
        { title: "Node.js", icon: <SiNodedotjs /> },
        { title: "PostgreSQL", icon: <SiPostgresql /> },
        { title: "AWS", icon: <SiAmazonwebservices /> },
      ],
      projectImage: "/ftc.png",
      backgroundColors: [
        "rgb(24, 80, 92)",
        "rgb(23, 120, 128)",
        "rgb(64, 224, 208)",
        "rgb(147, 249, 228)",
        "rgb(235, 255, 252)",
      ],
      liveURL: "#",
      githubURL: "#",
    },
    {
      title: "AI-Powered Assistant Prototype",
      shortSummary:
        "A multi-agent assistant for document analysis, intelligent extraction, and context-aware enterprise workflows.",
      description: [
        "Built a LangChain multi-agent system for document analysis and intelligent information extraction.",
        "Developed a React chat interface with streaming responses and conversation history management.",
        "Designed custom tools, memory systems, and agent workflows for context-aware interactions across sessions.",
        "Explored RAG, vector embeddings, and enterprise data retrieval to improve response relevance.",
      ],
      tagline: "Enterprise knowledge, made conversational",
      techs: [
        { title: "LangChain", icon: <SiOpenai /> },
        { title: "React", icon: <SiReact /> },
        { title: "Python", icon: <SiPython /> },
        { title: "OpenAI API", icon: <SiOpenai /> },
      ],
      projectImage: "/portfolio.png",
      backgroundColors: [
        "rgb(35, 24, 100)",
        "rgb(70, 55, 190)",
        "rgb(135, 120, 245)",
        "rgb(210, 205, 255)",
        "rgb(245, 244, 255)",
      ],
      liveURL: "#",
      githubURL: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center pt-16 text-neutral-800"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="mb-16 flex w-full max-w-7xl flex-col items-center px-4 pt-16 text-center font-sans sm:px-6 lg:px-10 xl:px-16"
      >
        <h1 className="max-w-6xl text-4xl font-semibold leading-tight sm:text-4xl md:text-5xl font-serif">
          Showcasing -
          <AuroraText
            className="font-display italic font-bold"
            colors={["#ce2094", "#7324daf8", "#e2258d"]}
            speed={2}
          >
            My Featured Projects
          </AuroraText>
        </h1>
        <h2 className="mt-2 text-lg text-neutral-600 sm:text-xl md:text-2xl">
          AI, frontend engineering, and scalable product experiences
        </h2>
        <div className="mt-8 flex items-center gap-1 rounded-full text-white backdrop-blur-md">
          <div className="flex cursor-default items-center gap-2 rounded-full bg-pink-600 px-6 py-2 font-bold">
            Resume Highlights
            <FiGithub className="text-xl text-white" />
          </div>
        </div>
      </motion.div>
      <StickyScroll content={content} />
    </section>
  );
};

export default Projects;
