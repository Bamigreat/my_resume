"use client";

import Link from "next/link";

import { ArrowRight } from "lucide-react";
import { X, Twitter, Github, Send, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import DotGridShader from "@/components/DotGridShader";

import ProjectCard from "@/components/project-card";
import AnimatedHeading from "@/components/animated-heading";
import RevealOnView from "@/components/reveal-on-view";
import React from "react";

import {
  bondhive,
  echo,
  grandma,
  gsapp,
  loggwork,
  token,
  civfund,
  reverl,
  lt,
  vt,
  wd,
  quickstay,
} from "../app/images/project";

export default function Page() {
  const [time, setTime] = React.useState(() => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  });

  React.useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const projects = [
    // {
    //   title: "Vault Town",
    //   href: "https://vault-town.vercel.app/",
    //   imageSrc: vt,
    //   priority: true,
    //   subtitle: "Deploy custom vaults. Lock tokens. Reward holders.",
    //   text2: "Built On EVM Networks",
    //   tags: ["Web3", "Crypto", "Dapps", "Sbts"],
    //   tagsClassName: "p-2",
    //   gradientFrom: "#0f172a",
    //   gradientTo: "#6d28d9",
    // },

    {
      title: "Lotto Fever",
      href: "https://lotto-fever-animated.vercel.app/",
      imageSrc: lt,
      priority: true,
      subtitle:
        "Welcome to Lotto Fever, the cutting-edge fusion of crypto innovation and the excitement of winning big! Lotto Fever, proudly presented by Digital Fever, brings you an electrifying opportunity to potentially win incredible prizes and rewards",
      text2: "Built On EVM Networks",
      tags: ["Web3", "Crypto", "Dapps", "Sbts"],
      gradientFrom: "#0f172a",
      gradientTo: "#6d28d9",
    },
    {
      title: "Echo",
      href: "https://echo-next-alpha.vercel.app/",
      imageSrc: echo,
      priority: true,
      subtitle:
        "Built for an Agency which comprises teams of passionate developers revolutionizing the concept of web3 development with tailormade support.",
      text2: "Built On EVM Networks",
      tags: ["Web3", "Crypto", "Dapps", "Sbts"],
      gradientFrom: "#0f172a",
      gradientTo: "#5bc0be",
    },
    // {
    //   title: "Gsapp",
    //   href: "https://gsapp-xi.vercel.app/dashboard",
    //   imageSrc: gsapp,
    //   priority: true,
    //   subtitle:
    //     "GSAPP is an innovative web application designed to streamline the management of condominiums. Tailored for property managers, residents, and owners, CondoManager Pro offers a comprehensive suite of tools to enhance efficiency and communication within the community",
    //   text2: "Built On EVM Networks",
    //   tags: ["Web3", "Crypto", "Dapps", "Sbts"],
    //   gradientFrom: "#0f172a",
    //   gradientTo: "#5bc0be",
    // },
    {
      title: "DBT",
      href: "https://dontbuythistoken.vercel.app/",
      imageSrc: token,
      priority: true,
      subtitle:
        "GSAPP is an innovative web application designed to streamline the management of condominiums. Tailored for property managers, residents, and owners, CondoManager Pro offers a comprehensive suite of tools to enhance efficiency and communication within the community",
      text2: "Built On EVM Networks",
      tags: ["Web3", "Crypto", "Dapps", "Sbts"],
      gradientFrom: "#0f172a",
      gradientTo: "#5bc0be",
    },
    {
      title: "Wonkey Donkey",
      href: "https://lotto-fever-animated.vercel.app/wonkey-donkey",
      imageSrc: wd,
      priority: true,
      subtitle:
        "Wonkey Donkeys are mutant, super-powered donkeys seeking revenge after escaping from abusive experiments on their farm.",
      text2: "Built On EVM Networks",
      tags: ["Web3", "Crypto", "Dapps", "Sbts"],
      gradientFrom: "#0f172a",
      gradientTo: "#5bc0be",
    },

    {
      title: "Quick Stay",
      href: "https://quickstay-inky-kappa.vercel.app/",
      imageSrc: quickstay,
      priority: true,
      subtitle:
        "Discover the world's most extraordinary places to stay, from boutique hotels to luxury villas and private islands",
      text2: "Built On EVM Networks",
      tags: ["Web2", "Hotel", "Booking"],
      tagsClassName: "p-2",
      gradientFrom: "#0f172a",
      gradientTo: "#6d28d9",
    },
  ];

  return (
    <main className="bg-neutral-950 text-white">
      {/* HERO: full-viewport row. Left is sticky; right scrolls internally. */}
      <section className="px-4 pt-4 pb-16 lg:pb-4">
        <div className="grid h-full grid-cols-1 gap-4 lg:grid-cols-[420px_1fr]">
          {/* LEFT: sticky and full height, no cut off */}
          <aside className="lg:sticky lg:top-4 lg:h-[calc(100svh-2rem)]">
            <RevealOnView
              as="div"
              intensity="hero"
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-8"
              staggerChildren
            >
              {/* Texture background */}
              <div className="pointer-events-none absolute inset-0 opacity-5 mix-blend-soft-light">
                <DotGridShader />
              </div>
              <div>
                {/* Wordmark */}

                <div className="flex justify-center items-center mb-6 space-x-5 bg-neutral-500/50 w-64 pr-6 pl-6 py-3 rounded-full mx-auto">
                  {time && (
                    <p className="text-grey-text-100/60 text-[12px] font-semibold relative after:content-[''] after:absolute after:bg-[#48e873] after:h-1.5 after:w-1.5 after:-left-4 after:rounded-full after:top-1/2 after:-translate-y-1/2 ">
                      {time}
                    </p>
                  )}
                  <p className="text-[14px]">Abuja Nigeria, NG</p>
                </div>

                <div className="mb-2 flex items-center gap-2">
                  <div className="text-2xl text-white/40 font-extrabold tracking-tight">
                    Frontend Dev
                  </div>
                  <div
                    className="h-2 w-2 rounded-full bg-[#48e873] animate-pulse"
                    aria-hidden="true"
                  />
                </div>

                {/* Headline with intro blur effect */}
                <AnimatedHeading
                  className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl"
                  lines={["OLORUNFEMI", "BAMIDELE"]}
                />

                <p className="mt-4 max-w-[42ch] text-lg text-white/70">
                  “I‘m a frontend engineer skilled in both Web2 and Web3
                  technologies. I have a strong interest in AI and backend
                  development, allowing me to create comprehensive and
                  innovative web solutions. My goal is to deliver high-quality,
                  efficient, and cutting-edge applications”
                </p>

                {/* CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full px-6 py-3 text-sm font-medium bg-neutral-500/50 hover:bg-neutral-500/25"
                  >
                    <a href="mailto:bamigreat97@gmail.com">
                      Send Mail
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>

                {/* Trusted by */}
                <div className="mt-10">
                  <p className="mb-3 text-xs font-semibold tracking-widest text-white/50">
                    FOR YOUR WORKS AND COLLABORATION
                  </p>

                  <ul className="flex flex-wrap gap-4 mb-6">
                    <li>
                      <a
                        href="https://x.com/olorunphemeey"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-800 border border-white/10">
                          <X className="h-5 w-5" />
                        </div>
                        {/* <span className="text-sm font-medium">Twitter</span> */}
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://github.com/Bamigreat"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-800 border border-white/10">
                          <Github className="h-5 w-5" />
                        </div>
                      </a>
                    </li>

                    <li>
                      <a
                        href="https://t.me/phemeey"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-800 border border-white/10">
                          <Send className="h-5 w-5" />
                        </div>
                        {/* <span className="text-sm font-medium">Telegram</span> */}
                      </a>
                    </li>
                  </ul>

                  <a
                    href="mailto:bamigreat97@gmail.com"
                    className="flex items-center gap-3 group"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-neutral-800 border border-white/10 group-hover:bg-neutral-700 transition-colors">
                      <Mail className="h-5 w-5 text-[#FDB022]" />
                    </div>
                    <span className="text-[#FDB022] underline underline-offset-4 text-sm sm:text-base md:text-lg font-semibold group-hover:underline-offset-8 transition-all break-all">
                      bamigreat97@gmail.com
                    </span>
                  </a>
                </div>
              </div>
            </RevealOnView>
          </aside>
          {/* RIGHT: simplified, no internal card or horizontal carousel */}
          <div className="space-y-4">
            <RevealOnView
              as="div"
              className="rounded-3xl border border-white/10 bg-neutral-900/60 px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-12">
                <div className="flex items-center gap-4 lg:gap-6">
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase">
                    Featured
                    <br />
                    Projects
                  </h2>
                  <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-neutral-800 border border-white/10">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-bold">
                      {projects.length}
                    </span>
                  </div>
                </div>

                {/* Right: Description */}
                <p className="text-sm sm:text-base lg:text-lg text-white/60 max-w-2xl leading-relaxed">
                  "Explore a collection of my standout projects, where
                  creativity meets technical expertise. Each project highlights
                  my ability to solve complex problems, deliver impactful
                  solutions, and continuously push the boundaries of what's
                  possible."
                </p>
              </div>
            </RevealOnView>

            {projects.map((p, idx) => (
              <ProjectCard
                key={p.title}
                title={p.title}
                subtitle={p.subtitle}
                imageSrc={
                  typeof p.imageSrc === "string" ? p.imageSrc : p.imageSrc.src
                }
                tags={p.tags}
                href={p.href}
                priority={p.priority}
                gradientFrom={p.gradientFrom}
                gradientTo={p.gradientTo}
                imageContainerClassName="lg:h-full"
                containerClassName="lg:h-[calc(100svh-2rem)]"
                revealDelay={idx * 0.06}
                tagsClassName="px-3 py-1.5"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
