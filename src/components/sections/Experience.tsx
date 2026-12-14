"use client";

import { motion } from "framer-motion";
import { AuroraText } from "../atoms";
import { Timeline } from "../molecules";
import { FaLocationDot } from "react-icons/fa6";
import { KsolvesIcon } from "@/assets";

const Experience = () => {
  const data = [
    {
      title: (
        <div className="text-neutral-600">
          <span className="text-sm">DECEMBER 2026 - PRESENT</span>
          <h1 className="my-1 text-2xl font-bold md:my-2 md:text-3xl">
            Senior Software Engineer
          </h1>
          <h2 className="flex items-center gap-2 text-sm md:text-md">
            <KsolvesIcon className="h-5 w-5" />
            Ksolves India Limited
          </h2>
          <p className="mt-1 flex items-center gap-2 text-sm md:text-md">
            <FaLocationDot />
            Indore, India
          </p>
        </div>
      ),
      className: "pt-10 md:pt-20",
      content: (
        <div className="mb-8 text-sm font-normal text-neutral-600 md:text-md lg:text-lg">
          <p>
            Senior Software Engineer leading the design and delivery of scalable
            web applications and mentoring engineers across frontend and
            full-stack initiatives.
          </p>
          <ul className="mt-3 mb-5 list-disc space-y-3 pl-6">
            {[
              "Lead technical decisions and frontend architecture for reliable, maintainable enterprise applications.",
              "Mentor engineers through code reviews, design discussions, and best-practice implementation.",
              "Drive performance, accessibility, and responsive improvements across products and shared component libraries.",
              "Collaborate with product, backend, and QA teams to deliver high-quality features from planning through release.",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      title: (
        <div className="text-neutral-600">
          <span className="text-sm">NOVEMBER 2022 - NOVEMBER 2026</span>
          <h1 className="my-1 text-2xl font-bold md:my-2 md:text-3xl">
            Software Engineer
          </h1>
          <h2 className="flex items-center gap-2 text-sm md:text-md">
            <KsolvesIcon className="h-5 w-5" />
            Ksolves India Limited
          </h2>
          <p className="mt-1 flex items-center gap-2 text-sm md:text-md">
            <FaLocationDot />
            Indore, India
          </p>
        </div>
      ),
      className: "pt-10 md:pt-20",
      content: (
        <div className="mb-8 text-sm font-normal text-neutral-600 md:text-md lg:text-lg">
          <p>
            Software Engineer building performant, scalable web applications
            with React, TypeScript, JavaScript, Node.js, and AWS. I collaborate
            across frontend, backend, and QA teams to deliver reliable
            enterprise products.
          </p>
          <ul className="mt-3 mb-5 list-disc space-y-3 pl-6">
            {[
              "Led frontend architecture with React.js, custom hooks, HOCs, and render props, improving performance by 30%.",
              "Designed normalized Redux Toolkit state structures and selector patterns, reducing state-related bugs by 40%.",
              "Developed reusable TypeScript component libraries used across 5+ projects, improving development velocity by 25%.",
              "Integrated RESTful APIs and React Query caching strategies, reducing unnecessary API calls by 35%.",
              "Debugged complex cross-browser and device issues and partnered with backend teams on Node.js authentication and validation middleware.",
              "Explored LangChain-powered LLM agents for workflow assistance and intelligent data processing.",
            ].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section
      id="experience"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-[url('/cubes.png')] px-4 pt-16 pb-12 text-neutral-800"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-7xl pt-12 font-sans sm:px-6 lg:px-10 xl:px-16"
      >
        <h1 className="text-center text-4xl font-semibold leading-tight sm:text-4xl md:text-5xl font-serif">
          The Timeline of -{" "}
          <AuroraText
            className="font-display italic font-bold"
            colors={["#ce2094", "#7324daf8", "#e2258d"]}
            speed={2}
          >
            Code, Growth, and Creativity
          </AuroraText>
        </h1>
        <Timeline data={data} />
      </motion.div>
    </section>
  );
};

export default Experience;
