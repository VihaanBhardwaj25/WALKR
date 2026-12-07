"use client";

import { LinkButton } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useRoutes } from "@/lib/routes";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Fragment, useRef } from "react";
import { LiveWalkCard } from "./LiveWalkCard";

const HEADLINE = ["Your", "dog’s", "favorite", "part", "of", "the", "day,", "tracked", "live."];

export function Hero() {
  const routes = useRoutes();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0.1, 0.45], reduce ? [0, 0] : [14, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.45], reduce ? [1, 1] : [0.93, 1]);

  return (
    <section className="relative px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:pt-24">
      <div className="mx-auto max-w-[1180px] text-center">
        <h1 className="mx-auto max-w-[14ch] text-display font-bold" aria-label={HEADLINE.join(" ")}>
          {HEADLINE.map((word, i) => (
            <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "105%", opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.08 + i * 0.055 }}
              >
                {word}
              </motion.span>
            </span>
            {i < HEADLINE.length - 1 && " "}
            </Fragment>
          ))}
        </h1>

        <motion.p
          className="mx-auto mt-6 max-w-[34rem] text-[18px] leading-relaxed text-ink-2 sm:text-[20px]"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Police-verified, academy-trained walkers who live in your neighbourhood. Watch every step on the map and get a
          report card when your dog is home.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Magnetic>
            <LinkButton href={routes.demo} size="lg" className="w-[min(320px,80vw)] sm:w-auto">
              Book a walk
            </LinkButton>
          </Magnetic>
          <Magnetic>
            <LinkButton href={routes.demoLive} variant="glass" size="lg" className="w-[min(320px,80vw)] sm:w-auto">
              Try the live demo
            </LinkButton>
          </Magnetic>
        </motion.div>
      </div>

      <div ref={stage} className="mx-auto mt-14 max-w-[1180px] [perspective:1600px] sm:mt-16">
        <motion.div
          style={{ rotateX, scale, transformOrigin: "50% 0%" }}
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass rounded-[32px] p-2 sm:p-3">
            <LiveWalkCard className="aspect-[4/5] rounded-[26px] sm:aspect-[16/9]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
