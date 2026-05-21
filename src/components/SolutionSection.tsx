import { motion } from "framer-motion"

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" as const },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
})

const features = [
  {
    title: "Curated Feed",
    description:
      "Hand-picked newsletters that match your interests — no algorithms, just quality.",
  },
  {
    title: "Writer Tools",
    description:
      "Powerful analytics, audience insights, and monetization tools for creators.",
  },
  {
    title: "Community",
    description:
      "Engage directly with readers through comments, polls, and live discussions.",
  },
  {
    title: "Distribution",
    description:
      "Reach new audiences through cross-promotion and our discovery network.",
  },
]

export default function SolutionSection() {
  return (
    <section className="py-32 md:py-44 px-4 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <motion.p
          {...fadeUp(0.05)}
          className="text-xs tracking-[3px] uppercase text-muted-foreground mb-4"
        >
          SOLUTION
        </motion.p>

        <motion.h2
          {...fadeUp(0.1)}
          className="text-4xl md:text-6xl font-medium tracking-[-1px] mb-12"
        >
          The platform for{" "}
          <span className="font-serif italic font-normal">meaningful</span>{" "}
          content
        </motion.h2>

        <motion.div {...fadeUp(0.15)} className="mb-20">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full rounded-2xl aspect-[3/1] object-cover"
          >
            <source
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
              type="video/mp4"
            />
          </video>
        </motion.div>

        <motion.div
          {...fadeUp(0.2)}
          className="grid md:grid-cols-4 gap-8"
        >
          {features.map((f) => (
            <div key={f.title}>
              <h3 className="font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
