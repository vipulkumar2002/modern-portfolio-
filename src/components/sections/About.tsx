"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/utils/constants";
import { AuroraText, BackgroundBeamsCollide, FloatingDock } from "../atoms";

const About = () => (
  <section
    id="about"
    className="relative flex min-h-dvh w-full flex-col items-center justify-center bg-white text-neutral-800"
  >
    <BackgroundBeamsCollide>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="flex w-full max-w-7xl flex-col items-center px-4 pt-12 text-center font-sans sm:px-6 lg:px-10 xl:px-16"
      >
        <h1 className="max-w-6xl font-serif text-4xl font-semibold leading-tight sm:text-4xl md:text-5xl">
          More Than Just Code -{" "}
          <AuroraText
            className="font-display italic font-bold"
            colors={["#ce2094", "#7324daf8", "#e2258d"]}
            speed={2}
          >
            I Build Experiences
          </AuroraText>
        </h1>
        <h2 className="mt-2 text-lg text-neutral-600 sm:text-xl md:text-2xl">
          Driven by curiosity, focused on craft, and fueled by continuous
          learning
        </h2>
        <div className="mt-15 flex w-full flex-col items-center gap-10 text-neutral-600 md:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="order-2 flex-1 space-y-4 text-left text-base leading-relaxed md:order-1 md:text-lg"
          >
            <h4 className="text-center text-sm font-bold tracking-wide text-neutral-500 md:text-left">
              KNOW ABOUT ME
            </h4>
            <p className="text-center md:text-left">
              Hey, I&apos;m Vipul Kumar Patel - a Senior Software Engineer with
              4+ years of experience building performant, scalable web
              applications.
            </p>
            <p className="text-center md:text-left">
              I work across React.js and Angular with TypeScript, JavaScript,
              and Python, building responsive interfaces, reusable component
              architecture, and reliable backend services with Node.js and
              Express.
            </p>
            <p className="text-center md:text-left">
              My experience includes Redux Toolkit, NgRx, React Query, RxJS,
              REST APIs, WebSockets, PostgreSQL, MongoDB, Redis, OAuth2,
              Cypress, unit testing, AWS, and CI/CD pipelines.
            </p>
            <p className="text-center md:text-left">
              I build Generative AI solutions with LangChain, LangFlow, OpenAI
              APIs, prompt engineering, RAG pipelines, vector embeddings,
              tool-calling agents, and multi-agent orchestration.
            </p>
            <p className="text-center md:text-left">
              I enjoy turning complex business requirements into scalable
              products, improving performance, mentoring engineers, and
              delivering thoughtful user experiences.
            </p>
            <p className="text-center md:text-left">
              When I&apos;m not coding, I&apos;m probably diving into a new tech
              tool, sipping coffee, or mentoring fellow developers in the
              community.
            </p>
            <p className="text-center md:text-left">
              Let&apos;s build something useful, maintainable, and ready to
              scale.
            </p>
            <FloatingDock
              mobileClassName="translate-y-20"
              items={SOCIAL_LINKS}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="order-1 flex flex-1 justify-center md:order-2 md:justify-end"
          >
            <Image
              src="/drowing-image.png"
              alt="Vipul Kumar Patel || Frontend Developer || React Developer"
              width={320}
              height={320}
              className="h-64 w-64 rounded-3xl object-cover shadow-xl md:h-80 md:w-80"
            />
          </motion.div>
        </div>
      </motion.div>
    </BackgroundBeamsCollide>
  </section>
);

export default About;
