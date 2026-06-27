import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Facebook, Linkedin, Twitter, CheckCircle2, ArrowRight, Mail } from "lucide-react";
import logoPath from "@assets/file_000000006a38720b85c6d550f642d737_1782576939398.png";

const queryClient = new QueryClient();

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />

      <div
        className="blob-1 absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 md:w-[520px] md:h-[520px] opacity-[0.12]"
        style={{ background: "radial-gradient(circle at 40% 40%, #0a2463, #1a3a8f)" }}
      />
      <div
        className="blob-2 absolute top-1/3 -right-24 w-64 h-64 sm:w-80 sm:h-80 md:w-[480px] md:h-[480px] opacity-[0.10]"
        style={{ background: "radial-gradient(circle at 60% 40%, #2563eb, #60a5fa)" }}
      />
      <div
        className="blob-3 absolute -bottom-16 left-1/4 w-56 h-56 sm:w-72 sm:h-72 md:w-[400px] md:h-[400px] opacity-[0.09]"
        style={{ background: "radial-gradient(circle at 50% 60%, #4f46e5, #818cf8)" }}
      />

      {[
        { size: 6,  top: "10%", left: "7%",  delay: 0,   dur: 6  },
        { size: 4,  top: "22%", left: "88%", delay: 1.2, dur: 8  },
        { size: 8,  top: "62%", left: "4%",  delay: 0.6, dur: 7  },
        { size: 5,  top: "78%", left: "82%", delay: 2,   dur: 9  },
        { size: 3,  top: "40%", left: "94%", delay: 0.4, dur: 5  },
        { size: 6,  top: "50%", left: "50%", delay: 1.8, dur: 10 },
        { size: 3,  top: "8%",  left: "55%", delay: 0.9, dur: 7  },
        { size: 4,  top: "86%", left: "32%", delay: 1.5, dur: 8  },
      ].map((c, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-blue-600 hidden sm:block"
          style={{ width: c.size, height: c.size, top: c.top, left: c.left, opacity: 0.15 }}
          animate={{ y: [0, -18, 0], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: c.dur, delay: c.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#2563eb 1px, transparent 1px), linear-gradient(90deg, #2563eb 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

function CountdownUnit({ label, value, delay }: { label: string; value: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="flex flex-col items-center"
      data-testid={`countdown-${label.toLowerCase()}`}
    >
      <div className="relative rounded-xl sm:rounded-2xl overflow-hidden w-full aspect-square max-w-[88px] sm:max-w-[96px] md:max-w-[112px] shadow-[0_4px_20px_rgba(37,99,235,0.15)] border border-blue-200 bg-white">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-blue-50/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[4px] bg-gradient-to-r from-blue-700 via-indigo-500 to-blue-400" />
        <div className="absolute inset-0 flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={value}
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="text-2xl sm:text-3xl md:text-4xl font-bold font-sans navy-gradient-text tabular-nums"
            >
              {value.toString().padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <span className="mt-2 text-[9px] sm:text-[10px] md:text-xs uppercase tracking-[0.18em] text-blue-600/80 font-semibold">
        {label}
      </span>
    </motion.div>
  );
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date("2026-07-27T00:00:00").getTime();
    const tick = () => {
      const distance = targetDate - Date.now();
      if (distance < 0) return;
      setTimeLeft({
        days:    Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours:   Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 md:gap-6 mt-8 sm:mt-10 mb-10 sm:mb-12 w-full max-w-[220px] sm:max-w-md md:max-w-xl">
      <CountdownUnit label="Days"    value={timeLeft.days}    delay={0.5} />
      <CountdownUnit label="Hours"   value={timeLeft.hours}   delay={0.6} />
      <CountdownUnit label="Minutes" value={timeLeft.minutes} delay={0.7} />
      <CountdownUnit label="Seconds" value={timeLeft.seconds} delay={0.8} />
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("submitting");
    setTimeout(() => setStatus("success"), 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.8 }}
      className="w-full max-w-xs sm:max-w-sm md:max-w-lg mx-auto px-1"
    >
      <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-white/85 backdrop-blur-xl border border-blue-100 shadow-[0_8px_40px_rgba(37,99,235,0.13)]">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-600 via-indigo-400 to-blue-300" />

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 py-4 sm:py-5 px-4 sm:px-6"
              data-testid="newsletter-success"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
              >
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </motion.div>
              <span className="font-semibold text-blue-900 text-sm sm:text-base text-center">
                You're on the list — we'll be in touch soon.
              </span>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2"
            >
              <div className="flex items-center flex-1 gap-2 px-3 sm:px-4 py-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={status === "submitting"}
                  className="flex-1 bg-transparent border-none text-gray-800 placeholder:text-gray-400 outline-none ring-0 text-sm min-w-0"
                  data-testid="input-email"
                />
              </div>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="shrink-0 bg-gradient-to-r from-[#0a2463] to-[#2563eb] hover:from-[#0f2e7a] hover:to-[#1d4ed8] text-white px-4 sm:px-5 py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2 text-sm shadow-md hover:shadow-blue-300/40 hover:-translate-y-0.5 active:translate-y-0"
                data-testid="button-notify"
              >
                {status === "submitting" ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Notify Me
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Home() {
  return (
    <div className="min-h-screen w-full relative flex flex-col overflow-hidden">
      <AnimatedBackground />

      <main className="relative z-10 w-full max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 flex flex-col items-center text-center flex-1 justify-center">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-7 sm:mb-10 md:mb-12"
        >
          <img
            src={logoPath}
            alt="primeEdge Solutions"
            className="h-32 sm:h-40 md:h-48 lg:h-56 w-auto object-contain max-w-[340px] sm:max-w-[460px] md:max-w-[560px] lg:max-w-[640px]"
            data-testid="img-logo"
          />
        </motion.div>

        {/* Tagline badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-6 sm:mb-8 inline-flex items-center gap-2 sm:gap-3"
        >
          <div className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-blue-400" />
          <span className="text-[10px] sm:text-xs md:text-sm font-bold tracking-[0.22em] sm:tracking-[0.28em] text-blue-600 uppercase bg-blue-50 border border-blue-100 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full whitespace-nowrap">
            Recruit &bull; Train &bull; Grow
          </span>
          <div className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-blue-400" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-[#0a1f4e] mb-4 sm:mb-6 leading-tight"
          data-testid="text-headline"
        >
          Something{" "}
          <span className="relative inline-block">
            <span className="navy-gradient-text">Extraordinary</span>
            <motion.span
              className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-400"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </span>
          <br />
          <span className="gold-gradient-text italic font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
            is Coming
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-500 max-w-xs sm:max-w-lg md:max-w-2xl mx-auto font-light leading-relaxed"
        >
          Connecting exceptional talent, building transformative careers, and creating
          the futures of industry-leading enterprises.
        </motion.p>

        <Countdown />
        <NewsletterForm />

        {/* Service pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="flex flex-wrap gap-2 sm:gap-3 justify-center mt-8 sm:mt-10 max-w-sm sm:max-w-none"
        >
          {["Executive Search", "Staffing Solutions", "Career Development", "HR Consulting"].map((tag) => (
            <span
              key={tag}
              className="text-[10px] sm:text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="relative z-10 w-full py-5 sm:py-6 px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 border-t border-blue-100/80"
      >
        <p className="text-xs sm:text-sm text-gray-400 text-center sm:text-left">
          &copy; {new Date().getFullYear()} primeEdge Solutions. All rights reserved.
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
          {[
            { icon: Linkedin, href: "#", label: "LinkedIn"  },
            { icon: Twitter,  href: "#", label: "Twitter"   },
            { icon: Facebook, href: "#", label: "Facebook"  },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-blue-100 flex items-center justify-center text-blue-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all duration-300 hover:-translate-y-0.5 bg-white shadow-sm"
              data-testid={`link-${s.label.toLowerCase()}`}
            >
              <s.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>
          ))}
        </div>
      </motion.footer>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
