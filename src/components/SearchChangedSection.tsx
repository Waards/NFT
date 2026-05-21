import { motion } from "framer-motion"

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" as const },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
})

const platforms = [
  {
    name: "ChatGPT",
    icon: "/assets/icon-chatgpt.svg",
    description:
      "AI-powered conversations that understand context, nuance, and intent.",
  },
  {
    name: "Perplexity",
    icon: "/assets/icon-perplexity.svg",
    description:
      "Search reimagined with real-time answers and cited sources.",
  },
  {
    name: "Google AI",
    icon: "/assets/icon-google.svg",
    description:
      "Next-generation models that redefine how we interact with information.",
  },
]

export default function SearchChangedSection() {
  return (
    <section className="pt-52 md:pt-64 pb-6 md:pb-9 px-4 text-center">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          {...fadeUp(0.1)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px]"
        >
          Search has changed. Have{" "}
          <span className="font-serif italic font-normal">you?</span>
        </motion.h2>

        <motion.p
          {...fadeUp(0.2)}
          className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 mb-24"
        >
          The way we find answers is evolving. AI-powered search is reshaping
          how we access, verify, and understand information.
        </motion.p>

        <motion.div
          {...fadeUp(0.3)}
          className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20"
        >
          {platforms.map((p) => (
            <div
              key={p.name}
              className="flex flex-col items-center text-center"
            >
              <div className="w-[200px] h-[200px] mb-6 flex items-center justify-center">
                <img
                  src={p.icon}
                  alt={p.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-semibold text-base mb-2">{p.name}</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                {p.description}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.p
          {...fadeUp(0.4)}
          className="text-muted-foreground text-sm text-center"
        >
          If you don&apos;t answer the questions, someone else will.
        </motion.p>
      </div>
    </section>
  )
}
