"use client";

import { LinkButton } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { useRoutes } from "@/lib/routes";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Fragment, useRef } from "react";
import { LiveWalkCard } from "./LiveWalkCard";

const HEADLINE = ["Your", "dog’s", "favorite", "part", "of", "the", "day,", "tracked", "live."];

/** One easing for the whole entrance: a long, decelerating settle with no overshoot. */
const EASE = [0.22, 1, 0.36, 1] as const;
const WORD_START = 0.15;
const WORD_STAGGER = 0.07;
const WORD_DURATION = 1.1;
/** The supporting copy starts as the last words are landing, not after a gap. */
const AFTER_HEADLINE = WORD_START + (HEADLINE.length - 1) * WORD_STAGGER + 0.35;

export function Hero() {
  const routes = useRoutes();
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  // Smooth the scroll signal so the tilt glides instead of stepping with each wheel notch.
  const smooth = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.6, restDelta: 0.0005 });
  const progress = reduce ? scrollYProgress : smooth;
  const rotateX = useTransform(progress, [0.08, 0.45], reduce ? [0, 0] : [12, 0]);
  const scale = useTransform(progress, [0.08, 0.45], reduce ? [1, 1] : [0.94, 1]);

  return (
    <section className="relative px-4 pt-14 pb-10 sm:px-6 sm:pt-20 lg:pt-24">
      <div className="mx-auto max-w-[1180px] text-center">
        <h1 className="mx-auto max-w-[14ch] text-display font-bold" aria-label={HEADLINE.join(" ")}>
          {HEADLINE.map((word, i) => (
            <Fragment key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    y: { duration: WORD_DURATION, ease: EASE, delay: WORD_START + i * WORD_STAGGER },
                    opacity: { duration: WORD_DURATION * 0.6, ease: "easeOut", delay: WORD_START + i * WORD_STAGGER },
                  }}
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
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: AFTER_HEADLINE, ease: EASE }}
        >
          Police-verified, academy-trained walkers who live in your neighbourhood. Watch every step on the map and get a
          report card when your dog is home.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: AFTER_HEADLINE + 0.12, ease: EASE }}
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
          initial={reduce ? false : { opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: AFTER_HEADLINE + 0.2, ease: EASE }}
        >
          <div className="glass rounded-[32px] p-2 sm:p-3">
            <LiveWalkCard className="aspect-[4/5] rounded-[26px] sm:aspect-[16/9]" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
