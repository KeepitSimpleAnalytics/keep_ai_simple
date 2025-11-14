import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function FlowFieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let particles = [];
    const numParticles = 400;
    const speed = 0.4;
    const lineColor = "rgba(0, 255, 255, 0.4)";

    function createGradient() {
      const g = ctx.createLinearGradient(0, 0, width, height);
      g.addColorStop(0, "#00E0FF");
      g.addColorStop(1, "#4F46E5");
      return g;
    }

    let gradient = createGradient();

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.angle = Math.random() * Math.PI * 2;
      }
      update() {
        const n = Math.sin(this.y * 0.002) + Math.cos(this.x * 0.002);
        this.angle = n * Math.PI;
        this.x += Math.cos(this.angle) * speed;
        this.y += Math.sin(this.angle) * speed;

        if (this.x > width || this.x < 0 || this.y > height || this.y < 0) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 0.5, 0, Math.PI * 2);
        ctx.fillStyle = lineColor;
        ctx.fill();
      }
    }

    function init() {
      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    }

    function animate() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = gradient;

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    init();
    animate();

    function handleResize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      gradient = createGradient();
      init();
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-0 opacity-80"
    />
  );
}

function App() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 200], [1, 0.85]);
  const heroY = useTransform(scrollY, [0, 200], [0, -40]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [submitting, setSubmitting] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  const handleExploreClick = () => {
    const el = document.getElementById("process");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactClick = () => {
    setShowContactForm(true);
    // Allow the form section to mount before attempting to scroll to it.
    requestAnimationFrame(() => {
      const el = document.getElementById("contact");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      resetForm();
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-950 to-gray-900 text-white overflow-x-hidden">
      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative flex flex-col items-center justify-center text-center py-32 px-6 overflow-hidden"
      >
        <FlowFieldBackground />

        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-4 relative z-10"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Understand. Structure. Simplify.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8 relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Keep AI Simple helps you build clarity before complexity — understand
          the process, structure your data, and then choose the right tool.
        </motion.p>

        <button
          onClick={handleExploreClick}
          className="bg-cyan-500 hover:bg-cyan-400 text-black text-lg px-8 py-3 rounded-xl shadow-lg relative z-10 transition-colors"
        >
          Explore the Process
        </button>
      </motion.section>

      {/* Process Section */}
      <section id="process" className="px-8 py-24 bg-gray-950 text-center">
        <motion.h2
          className="text-4xl font-semibold mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The Process Before the Tool
        </motion.h2>

        <motion.p
          className="text-gray-400 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          We begin by mapping your workflows, understanding decision points, and
          clarifying how data drives value. The technology follows — not the
          other way around.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            {
              title: "Understand",
              desc: "Map your workflows and uncover inefficiencies.",
            },
            {
              title: "Structure",
              desc: "Architect processes that make complexity manageable.",
            },
            {
              title: "Simplify",
              desc: "Deploy only what serves the process best.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-6 bg-gray-900 rounded-2xl border border-gray-800"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="text-2xl font-semibold mb-2 text-cyan-400">
                {item.title}
              </h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Data-Driven Decisions Section */}
      <section className="bg-black text-center py-24">
        <motion.h2
          className="text-4xl font-semibold mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Data-Driven, Not Tool-Driven
        </motion.h2>

        <motion.p
          className="text-gray-400 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Intelligent systems begin with structured, well-understood data. We
          use data to clarify the problem space before any AI or ML solution is
          applied.
        </motion.p>

        <div className="flex justify-center gap-6 items-center text-cyan-400 text-xl md:text-2xl font-semibold tracking-wide">
          {["Data", "→", "Structure", "→", "Insight", "→", "Action"].map(
            (text, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.4, duration: 0.6 }}
                className="inline-block"
              >
                {text}
              </motion.span>
            )
          )}
        </div>
      </section>

      {/* Philosophy + CTA */}
      <section className="text-center py-24 bg-gradient-to-b from-gray-950 to-black">
        <motion.h2
          className="text-4xl font-semibold mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Simplicity is Sophistication
        </motion.h2>

        <motion.p
          className="text-gray-400 max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          AI should enhance human reasoning — not replace it. At Keep AI Simple,
          we help you find clarity, structure systems, and make intelligent,
          human-aligned decisions.
        </motion.p>

        <button
          onClick={handleContactClick}
          className="inline-block bg-white text-black text-lg px-8 py-3 rounded-xl hover:bg-gray-100 transition-all duration-300"
        >
          Let’s Simplify Together
        </button>
      </section>

      {/* Contact Section */}
      {showContactForm && (
        <section
          id="contact"
          className="px-6 py-20 bg-black flex justify-center"
        >
          <div className="w-full max-w-xl bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-3xl font-semibold mb-4 text-center">
              Tell Me What You’re Trying to Simplify
            </h2>
            <p className="text-gray-400 mb-8 text-center">
              Share a bit about your data, processes, or AI ideas. I’ll follow
              up with a thoughtful response—not a sales script.
            </p>

            {status === "success" ? (
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-semibold">Message Received</h3>
                <p className="text-gray-300">
                  Thanks for contacting Keep AI Simple. We’ll be in touch soon
                  to help you keep it simple.
                </p>
                <button
                  type="button"
                  className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  onClick={() => {
                    setStatus(null);
                    resetForm();
                  }}
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    What would you like to simplify?
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    className="w-full rounded-lg bg-gray-950 border border-gray-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="Describe your project, process, or problem…"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 disabled:cursor-not-allowed text-black font-medium py-2.5 rounded-lg transition-colors"
                >
                  {submitting ? "Submitting..." : "Submit"}
                </button>

                {status === "error" && (
                  <p className="text-sm text-red-400 text-center mt-2">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
