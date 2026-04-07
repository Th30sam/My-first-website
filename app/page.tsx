"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitBranch, Link2, MessageCircle } from "lucide-react"
import { Spotlight } from "@/components/ui/spotlight"
import { ContainerTextFlip } from "@/components/ui/container-text-flip"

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

        <div className="relative flex w-full justify-center lg:w-1/2">
          <div className="absolute inset-x-0 top-1/4 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10" />
          <div className="relative overflow-hidden rounded-full border border-slate-200/40 ring-2 ring-primary/20 dark:border-white/10">
            <Image
              src="/profile.jpg"
              alt="Profile photo"
              width={320}
              height={320}
              className="rounded-full object-cover"
              priority
            />
          </div>
        </div>
      </motion.section>
    </main>
  )
}
