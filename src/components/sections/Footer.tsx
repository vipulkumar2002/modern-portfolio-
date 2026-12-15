"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HiMail } from "react-icons/hi";
import { CONTACT_EMAIL, CONTACT_PHONE, SOCIAL_LINKS } from "@/utils/constants";
import { FiPhone } from "react-icons/fi";
import { FaDownload } from "react-icons/fa6";
import Modal from "../molecules/Modal";

const Footer = () => {
  const [isResumePreviewOpen, setIsResumePreviewOpen] = useState(false);

  return (
    <footer className="relative flex flex-col items-center justify-center w-full bg-backgroundBlue text-neutral-300 font-sans px-4 sm:px-6 lg:px-10 xl:px-16">
      <div className="mx-auto h-px w-full bg-gradient-to-r from-white/50 via-white/80 to-white/50" />

      <div className="container mx-auto mb-12 mt-6 grid max-w-6xl gap-8 py-12 md:grid-cols-[1.1fr_1.4fr_1.1fr] md:gap-16 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            Vipul Kumar Patel
          </h2>
          <p className="mt-3 text-sm text-neutral-300">
            Help you launch experiences that look great, perform fast, and scale
            effortlessly — front to back.
          </p>
          <div className="mt-4 flex gap-4 justify-center md:justify-start">
            {SOCIAL_LINKS.map(({ href, label, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 transition-colors hover:text-primaryYellow"
              >
                <span className="sr-only">{label}</span>
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Nav Links */}
        <div className="grid grid-cols-2 gap-4 gap-y-8 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-medium text-white">General</h3>
            <ul className="mt-4 flex flex-col gap-y-3 text-sm">
              {["Home", "About", "Experience", "Projects"].map((text, i) => (
                <li key={i}>
                  <Link
                    href={`/${text === "Home" ? "" : "#" + text.toLowerCase()}`}
                    className="transition-colors hover:text-primaryYellow"
                  >
                    {text}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/Vipul-Patel-Resume.pdf"
                  onClick={(event) => {
                    event.preventDefault();
                    setIsResumePreviewOpen(true);
                  }}
                  className="flex items-center justify-center gap-1 transition-colors hover:text-primaryYellow md:justify-start"
                >
                  Resume <FaDownload />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-white">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-y-3 text-sm">
              {SOCIAL_LINKS.map((item, i) => (
                <li key={i}>
                  <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    href={item.href}
                    className="transition-colors hover:text-primaryYellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* KEY WORDS HIDDEN */}
        <div className="hidden">
          <h1>Vipul Kumar Patel</h1>
          <h1>Software Engineer</h1>
          <h1>React Developer</h1>
          <h1>Generative AI Developer</h1>
          <h1>end to end delivery</h1>
          <h1>React</h1>
          <h1>Next.js</h1>
          <h1>Javascript</h1>
          <h1>Typescript</h1>
          <h1>Node.js</h1>
          <h1>Express.js</h1>
          <h1>MongoDB</h1>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-base text-neutral-200">
            Feel free to reach out to me for any inquiries or collaboration
            opportunities.
          </h2>
          <p className="mt-3 flex items-center gap-2 text-base text-primaryYellow justify-center md:justify-start">
            <HiMail />
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Portfolio%20inquiry`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-3 flex items-center justify-center gap-2 text-base text-primaryYellow md:justify-start">
            <FiPhone />
            <a href={`tel:${CONTACT_PHONE}`} className="hover:underline">
              {CONTACT_PHONE}
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto h-px w-full max-w-7xl bg-gradient-to-r from-primaryYellow via-white/50 to-primaryYellow" />
      <p className="container py-10 text-center text-sm text-neutral-100">
        Copyright © {new Date().getFullYear()} Vipul Kumar Patel. All rights
        reserved.
      </p>
      <Modal
        isOpen={isResumePreviewOpen}
        onClose={() => setIsResumePreviewOpen(false)}
      >
        <div className="relative flex h-full w-full max-w-4xl flex-col gap-4">
          <div className="flex justify-end gap-3">
            <a
              href="/Vipul-Patel-Resume.pdf"
              download
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-backgroundBlue transition hover:bg-primaryYellow"
            >
              <FaDownload />
              Download
            </a>
            <button
              type="button"
              onClick={() => setIsResumePreviewOpen(false)}
              className="rounded-full border border-white/50 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Close
            </button>
          </div>
          <iframe
            src="/Vipul-Patel-Resume.pdf"
            title="Vipul Patel resume preview"
            className="min-h-0 flex-1 rounded-lg bg-white"
          />
        </div>
      </Modal>
    </footer>
  );
};

export default Footer;
