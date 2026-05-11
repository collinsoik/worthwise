"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export function Nav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-6 pt-5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/[0.06] bg-black/40 px-5 py-2.5 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold">
          <div className="relative flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-white to-[#b89dff]">
            <Sparkles className="h-3 w-3 text-black" strokeWidth={2.5} />
          </div>
          <span className="tracking-tight">WorthWise</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <Link
            href="/#features"
            className="text-sm text-muted transition-colors hover:text-white"
          >
            Features
          </Link>
          <Link
            href="/results"
            className="text-sm text-muted transition-colors hover:text-white"
          >
            Demo
          </Link>
          <Link
            href="/#how"
            className="text-sm text-muted transition-colors hover:text-white"
          >
            How it works
          </Link>
        </nav>

        <Link href="/analyze">
          <Button size="sm">Analyze offer</Button>
        </Link>
      </div>
    </motion.header>
  );
}
