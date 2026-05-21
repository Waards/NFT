import { motion } from "framer-motion"

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" as const },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
})

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-background to-transparent z-[2]" />

      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-28 md:pt-32 max-w-7xl mx-auto">
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-0 mb-8">
          <div className="flex -space-x-2">
            {["/assets/avatar-1.svg", "/assets/avatar-2.svg", "/assets/avatar-3.svg"].map(
              (src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className="w-8 h-8 rounded-full border-2 border-background"
                />
              )
            )}
          </div>
          <span className="text-muted-foreground text-sm ml-3">
            7,000+ people already subscribed
          </span>
        </motion.div>

        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] max-w-7xl mx-auto"
        >
          Get{" "}
          <span className="font-serif italic font-normal">Inspired</span> with
          Us
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="text-lg mt-6 max-w-2xl"
          style={{ color: "hsl(var(--hero-subtitle))" }}
        >
          Join our feed for meaningful updates, news around technology and a
          shared journey toward depth and direction.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-10 w-full max-w-lg">
          <div className="liquid-glass rounded-full p-2 flex items-center justify-between">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent border-none outline-none px-5 py-2 text-sm text-foreground placeholder:text-muted-foreground flex-1"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-foreground text-background rounded-full px-8 py-3 text-sm font-medium"
            >
              SUBSCRIBE
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
