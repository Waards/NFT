import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"

function Word({
  word,
  scrollYProgress,
  index,
  total,
  highlight,
  offsetStart = 0,
}: {
  word: string
  scrollYProgress: MotionValue<number>
  index: number
  total: number
  highlight?: boolean
  offsetStart?: number
}) {
  const start = offsetStart + (index / total) * (1 - offsetStart)
  const opacity = useTransform(scrollYProgress, [start, start + 0.12], [0.15, 1])
  return (
    <motion.span
      style={{ opacity }}
      className={highlight ? "text-foreground" : "text-[hsl(var(--hero-subtitle))]"}
    >
      {word}{" "}
    </motion.span>
  )
}

export default function MissionSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const p1 =
    "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having."
  const p1Words = p1.split(" ")
  const highlightWords = new Set(["curiosity", "meets", "clarity"])

  const p2 =
    "A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved."
  const p2Words = p2.split(" ")

  const stripPunctuation = (w: string) => w.replace(/[^a-zA-Z]/g, "")

  return (
    <section ref={sectionRef} className="pt-0 pb-32 md:pb-44 px-4 text-center">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center mb-16">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full max-w-[800px] aspect-square object-cover rounded-2xl"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <p className="text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] max-w-6xl mx-auto leading-snug">
          {p1Words.map((word, i) => (
            <Word
              key={`p1-${i}`}
              word={word}
              scrollYProgress={scrollYProgress}
              index={i}
              total={p1Words.length}
              highlight={highlightWords.has(stripPunctuation(word))}
              offsetStart={0}
            />
          ))}
        </p>

        <p className="text-xl md:text-2xl lg:text-3xl font-medium mt-10 max-w-5xl mx-auto leading-snug">
          {p2Words.map((word, i) => (
            <Word
              key={`p2-${i}`}
              word={word}
              scrollYProgress={scrollYProgress}
              index={i}
              total={p2Words.length}
              offsetStart={0.3}
            />
          ))}
        </p>
      </div>
    </section>
  )
}
