"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaNetworkWired, FaRobot } from "react-icons/fa6";
import { AuroraText } from "../atoms";
import { StickyScroll } from "../molecules";
import {
  SiAmazonwebservices,
  SiAngular,
  SiCypress,
  SiJavascript,
  SiLangchain,
  SiNgrx,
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
      title: "AI-Powered Load Optimization Advisor Agent",
      shortSummary:
        "An agentic AI solution for intelligent logistics planning, dispatch automation, vehicle allocation, and load optimization.",
      description: [
        "Designed and developed an LLM-powered tool-calling agent to automate pre-shift dispatch planning, vehicle allocation, and load optimization.",
        "Integrated a custom Python optimization solver with the AI agent for LIFO sequencing, cubic utilization, and axle weight constraints.",
        "Combined LLM-driven interaction with constraint-based optimization to support intelligent logistics planning and operational decision-making.",
        "Achieved a 10–15% reduction in fleet requirements and reduced manual planning time from hours to seconds through AI-driven workflow automation.",
      ],
      tagline: "Agentic AI for intelligent logistics planning",
      techs: [
        { title: "LangFlow", icon: <SiLangchain /> },
        { title: "OpenAI", icon: <SiOpenai /> },
        { title: "Python", icon: <SiPython /> },
        { title: "Tool Calling", icon: <FaRobot /> },
        { title: "Constraint Optimization", icon: <FaNetworkWired /> },
      ],
      projectImage: "/ai-load-optimization.png",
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
      title: "Inventory Management System",
      shortSummary:
        "An enterprise retail solution built around Angular for real-time inventory tracking, customizable counting workflows, and audit operations.",
      description: [
        "Built a comprehensive Angular application with reactive forms and RxJS observables for real-time inventory tracking and audit workflows.",
        "Implemented customizable count workflows using dynamic component rendering and Angular routing guards for role-based access control.",
        "Wrote unit and Cypress end-to-end tests to validate critical workflows and catch regressions before deployment.",
        "Optimized performance with lazy loading, OnPush change detection, and virtual scrolling for large inventory datasets.",
        "Debugged and resolved data-sync and rendering issues across modules, improving application stability for end users.",
      ],
      tagline: "Reliable Angular workflows for enterprise retail",
      techs: [
        { title: "Angular", icon: <SiAngular /> },
        { title: "React", icon: <SiReact /> },
        { title: "JavaScript", icon: <SiJavascript /> },
        { title: "TypeScript", icon: <SiTypescript /> },
        { title: "NgRx", icon: <SiNgrx /> },
        { title: "RxJS", icon: <FaCode /> },
        { title: "Cypress", icon: <SiCypress /> },
      ],
      projectImage: "/omnicounts-inventory.png",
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
      title: "Educational Platform",
      shortSummary:
        "A comprehensive EdTech platform for live assessments, interactive polling, course management, and learning progress.",
      description: [
        "Architected a responsive Angular frontend with modular component structure and WebSocket-powered live polling and assessments.",
        "Designed interactive content management workflows with drag-and-drop functionality, rich-text editing, and media uploads.",
        "Developed scalable Node.js backend services and secure REST APIs for authentication, course management, and learning progress.",
        "Wrote unit and Cypress tests for critical user flows, deployed the platform on AWS, and set up CI/CD workflows for automated delivery.",
      ],
      tagline: "Real-time learning experiences that scale",
      techs: [
        { title: "Angular", icon: <SiAngular /> },
        { title: "React", icon: <SiReact /> },
        { title: "JavaScript", icon: <SiJavascript /> },
        { title: "TypeScript", icon: <SiTypescript /> },
        { title: "Node.js", icon: <SiNodedotjs /> },
        { title: "PostgreSQL", icon: <SiPostgresql /> },
        { title: "WebSockets", icon: <FaNetworkWired /> },
        { title: "AWS", icon: <SiAmazonwebservices /> },
        { title: "Cypress", icon: <SiCypress /> },
      ],
      projectImage: "/echo360-educational-platform.png",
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
