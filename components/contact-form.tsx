"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"

const emailAddress = "shahumang19@gmail.com"
const emailSubject = encodeURIComponent("Portfolio inquiry")
const emailBody = encodeURIComponent(
  "Hi Umang,\n\nI would like to connect with you about:\n\n"
)
const emailHref = `mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`

export function ContactForm() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="group relative overflow-hidden rounded-3xl border border-blue-900/40 bg-slate-950/60 p-7 shadow-2xl backdrop-blur-sm transition duration-300 hover:border-phthalo-500/50 sm:p-10">
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-phthalo-500/20 blur-3xl transition duration-500 group-hover:bg-phthalo-500/30" />
        <div className="absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-phthalo-700/20 blur-3xl" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-phthalo-500/30 bg-phthalo-500/10">
              <Mail className="h-6 w-6 text-phthalo-300" />
            </div>

            <p className="mt-7 text-sm uppercase tracking-[0.25em] text-phthalo-300">
              Get in touch
            </p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Have a project, role, or idea?
            </h3>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
              If the problem is messy, visual, or real-time, that is usually the interesting part. Send it over.
            </p>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-blue-900/40 bg-slate-950/55 p-5">
            <Button
              asChild
              className="h-12 w-full bg-gradient-to-r from-phthalo-600 to-phthalo-800 text-base hover:from-phthalo-500 hover:to-phthalo-700"
            >
              <a href={emailHref}>
                Email me
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Weird constraints are welcome. The best projects usually start there.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
