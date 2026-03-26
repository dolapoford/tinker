import { useState } from "react";
import { motion } from "framer-motion";

function SecureIoTLandingPage() {
  const [email, setEmail] = useState("");

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const devices = [
    { icon: "📷", name: "IP Camera", status: "protected", risk: "high" },
    { icon: "🖨️", name: "Printer", status: "protected", risk: "medium" },
    { icon: "🌡️", name: "Smart Thermostat", status: "protected", risk: "low" },
    { icon: "☕", name: "Coffee Machine", status: "isolated", risk: "critical" },
  ];

  const problems = [
    {
      stat: "70%",
      label: "of IoT devices have critical vulnerabilities",
      icon: "⚠️",
    },
    { stat: "$4.45M", label: "average cost of a data breach", icon: "💸" },
    {
      stat: "90%",
      label: "of organizations experienced IoT attacks",
      icon: "🎯",
    },
  ];

  const features = [
    {
      icon: "🔍",
      title: "Automatic Discovery",
      description:
        "Finds every device on your network within minutes. No configuration needed.",
      features: ["Passive scanning", "Active probing", "Shadow IoT detection"],
    },
    {
      icon: "🧠",
      title: "Smart Classification",
      description:
        "AI-powered identification of device types, manufacturers, and vulnerabilities.",
      features: ["85%+ accuracy", "Risk scoring", "Behavioral analysis"],
    },
    {
      icon: "🔐",
      title: "Auto-Segmentation",
      description:
        "Instantly isolates devices into secure micro-segments with one click.",
      features: [
        "Zero-trust architecture",
        "Custom policies",
        "Emergency quarantine",
      ],
    },
  ];

  return (
    <div className="min-h-screen text-white bg-linear-to-br from-[#1a1a2e] to-[#16213e]">
      {/* Hero Section */}
      <div className="relative overflow-hidden device-grid">
        {/* Animated background elements */}
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="relative z-10 container mx-auto px-6 pt-20 pb-32">
          {/* Nav */}
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex justify-between items-center mb-20"
          >
            <div className="flex items-center space-x-2">
              <div className="text-3xl">🛡️</div>
              <span className="text-2xl font-bold">SecureIoT</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Get Early Access
            </motion.button>
          </motion.nav>

          {/* Hero Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="initial" animate="animate" variants={stagger}>
              <motion.div
                variants={fadeInUp}
                className="inline-block bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-2 mb-6"
              >
                <span className="text-sm font-medium text-purple-300">
                  🚀 Launching Q1 2027
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl lg:text-7xl font-black mb-6 leading-tight"
              >
                Stop IoT Devices From
                <span className="text-gradient block">
                  Becoming Attack Vectors
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-300 mb-8 leading-relaxed"
              >
                Automatically discover, classify, and isolate every IoT device
                on your network. One compromised coffee machine shouldn't mean a
                data breach.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-6 py-4 rounded-lg bg-white/10 border border-white/20 backdrop-blur-sm focus:outline-none focus:border-purple-500 transition-colors"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 rounded-lg font-bold hover:shadow-xl transition-shadow glow"
                >
                  Join Waitlist
                </motion.button>
              </motion.div>

              <motion.p
                variants={fadeInUp}
                className="text-sm text-gray-400 mt-4"
              >
                💡 Be the first to know when we launch
              </motion.p>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-linear-to-br from-purple-900/40 to-blue-900/40 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                {/* Mock network visualization */}
                <div className="space-y-4">
                  {devices.map((device, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className={`flex items-center justify-between p-4 rounded-xl ${
                        device.status === "isolated"
                          ? "bg-red-500/20 border border-red-500/30"
                          : "bg-green-500/20 border border-green-500/30"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{device.icon}</span>
                        <div>
                          <div className="font-semibold">{device.name}</div>
                          <div className="text-xs text-gray-400 capitalize">
                            {device.status}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`text-xs px-3 py-1 rounded-full ${
                          device.risk === "critical"
                            ? "bg-red-500 text-white"
                            : device.risk === "high"
                            ? "bg-orange-500 text-white"
                            : device.risk === "medium"
                            ? "bg-yellow-500 text-black"
                            : "bg-green-500 text-white"
                        }`}
                      >
                        {device.risk.toUpperCase()}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-lg font-bold shadow-xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ✅ All Secured
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <div className="bg-gray-900/50 py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">The Problem is Real</h2>
            <p className="text-xl text-gray-400">
              And it's getting worse every day
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-linear-to-br from-red-900/20 to-orange-900/20 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20 text-center"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-4xl font-bold text-red-400 mb-2">
                  {item.stat}
                </div>
                <div className="text-gray-300">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">How SecureIoT Works</h2>
            <p className="text-xl text-gray-400">
              Three simple steps to total protection
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-linear-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20"
              >
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-300 mb-6">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.features.map((f, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-gray-400"
                    >
                      <span className="text-green-400 mr-2">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-linear-to-r from-purple-600 to-blue-600 py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Secure Your Network?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join the waitlist for early access and exclusive pricing
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-12 py-4 rounded-lg font-bold text-lg shadow-2xl hover:shadow-white/50 transition-shadow"
            >
              Get Early Access →
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/30 py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="text-3xl">🛡️</div>
            <span className="text-2xl font-bold">SecureIoT</span>
          </div>
          <p className="text-gray-400 mb-4">
            Protecting networks, one device at a time
          </p>
          <p className="text-sm text-gray-500">
            © 2026 SecureIoT. Launching Q1 2027.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default SecureIoTLandingPage;
