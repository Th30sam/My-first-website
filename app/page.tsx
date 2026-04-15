"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Link2, MessageCircle } from "lucide-react"
import { Spotlight } from "@/components/ui/spotlight"
import { ContainerTextFlip } from "@/components/ui/container-text-flip"
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid"

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,197,94,0.14),transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.1),transparent_20%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_25%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[length:40px_40px] bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] opacity-30 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] dark:opacity-20" />
      <Spotlight className="opacity-70 -top-24 left-1/2 h-[160%] w-[160%] -translate-x-1/2" fill="white" />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-16 px-6 py-16 sm:px-10 lg:flex-row lg:gap-24"
      >
        <div className="w-full max-w-2xl space-y-8 lg:w-1/2">
          <div className="inline-flex items-center gap-3 rounded-full border border-slate-200/40 bg-slate-50/80 px-4 py-2 text-sm text-slate-900 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <Badge className="bg-transparent px-0 py-0 text-sm font-semibold text-slate-900 shadow-none dark:text-white">
              Available for work
            </Badge>
          </div>

          <div className="space-y-6">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">Theo</span>
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xl font-medium text-slate-700 dark:text-slate-300">
              <span>I build</span>
              <ContainerTextFlip
                words={["Networking", "Web Development", "Linux", "Design", "CCTV", "Next.js"]}
                className="inline-flex"
                textClassName="text-slate-900 dark:text-white"
              />
            </div>

            <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">
              I build thoughtful digital experiences, work across networks and cloud systems, and enjoy turning complex requirements into polished, user-friendly solutions.
              When I&apos;m not coding, I&apos;m exploring new tooling, improving Linux workflows, and designing stronger systems for modern teams.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild>
              <Link href="/projects">View My Work</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/contact">Contact Me</Link>
            </Button>
          </div>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
            <Link href="#" className="transition hover:text-slate-900 dark:hover:text-white">
              <GitBranch className="h-6 w-6" />
            </Link>
            <Link href="#" className="transition hover:text-slate-900 dark:hover:text-white">
              <Link2 className="h-6 w-6" />
            </Link>
            <Link href="#" className="transition hover:text-slate-900 dark:hover:text-white">
              <MessageCircle className="h-6 w-6" />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative w-full max-w-[550px] aspect-square mx-auto order-1 lg:order-2"
        >
          {/* Subtle glow behind image */}
          <div className="absolute inset-0 bg-primary/10 rounded-2xl blur-3xl -z-10 scale-95" />

          {/* Online badge */}
          <div className="absolute top-4 right-4 z-10">
            <Badge className="bg-background/80 backdrop-blur-sm border border-border/40 flex items-center gap-1.5 px-2 py-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium">Online</span>
            </Badge>
          </div>

          <Image
            src="/profile.jpeg"
            alt="Profile Photo"
            fill
            priority
            className="object-cover object-top rounded-2xl shadow-2xl border border-border/40
                       hover:scale-[1.02] transition-transform duration-500"
          />
        </motion.div>
      </motion.section>

      {/* Projects Bento Grid Section */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-slate-950 dark:text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Check out some of my recent work and designs
          </p>
        </motion.div>

        <BentoGrid className="max-w-6xl mx-auto">
          <BentoGridItem
            header={
              <div className="relative w-full h-full min-h-[200px] rounded-lg overflow-hidden">
                <Image
                  src="/Project1.png"
                  alt="Project 1"
                  fill
                  className="object-cover"
                />
              </div>
            }
            className="md:col-span-1"
          >
            <Button asChild className="w-full">
              <Link href="https://canva.link/1tclxjvsa2kios5" target="_blank" rel="noopener noreferrer">
                View Project
              </Link>
            </Button>
          </BentoGridItem>

          <BentoGridItem
            header={
              <div className="relative w-full h-full min-h-[200px] rounded-lg overflow-hidden">
                <Image
                  src="/project2.png"
                  alt="Project 2"
                  fill
                  className="object-cover"
                />
              </div>
            }
            className="md:col-span-1"
          >
            <Button asChild className="w-full">
              <Link href="https://canva.link/h90gbl1ejnf9ll2" target="_blank" rel="noopener noreferrer">
                View Project
              </Link>
            </Button>
          </BentoGridItem>

          <BentoGridItem
            header={
              <div className="relative w-full h-full min-h-[200px] rounded-lg overflow-hidden">
                <Image
                  src="/project3.png"
                  alt="Project 3"
                  fill
                  className="object-cover"
                />
              </div>
            }
            className="md:col-span-1"
          >
            <Button asChild className="w-full">
              <Link href="https://canva.link/b4xtxbyr1b1dcxh" target="_blank" rel="noopener noreferrer">
                View Project
              </Link>
            </Button>
          </BentoGridItem>
        </BentoGrid>
      </section>
    </main>
  )
}
