import { motion } from "framer-motion";

function SecureIoTLanding() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 },
    },
  };

  const stats = [
    { label: "Project Duration", value: "12 Months", icon: "📅" },
    { label: "Team Size", value: "4 Roles", icon: "👥" },
    { label: "Launch Target", value: "Q1 2027", icon: "🚀" },
    { label: "Market", value: "SMB + IoT", icon: "🎯" },
  ];

  const roles = [
    {
      title: "Network & Python Engineer",
      icon: "🔌",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Frontend Developer",
      icon: "🎨",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Backend Developer",
      icon: "⚙️",
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Cybersecurity Specialist",
      icon: "🛡️",
      color: "from-red-500 to-orange-500",
    },
  ];

  const phases = [
    "Foundation",
    "Discovery",
    "Profiling",
    "Segmentation",
    "Dashboard",
    "ML & Launch",
  ];

  const features = [
    { icon: "🔍", title: "Auto Discovery", desc: "Find every device in minutes" },
    { icon: "📊", title: "Smart Profiling", desc: "AI-powered classification" },
    {
      icon: "🔒",
      title: "Micro-Segmentation",
      desc: "Automated isolation policies",
    },
  ];

  return (
    <div className="min-h-screen security-grid relative overflow-hidden bg-linear-to-br from-[#667eea] to-[#764ba2]">
      {/* Animated background orbs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-30"
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-block glass rounded-full px-6 py-2 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-white text-sm font-semibold">
              🎉 Project Kickoff - February 2026
            </span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-bold text-white mb-6"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            🛡️ SecureIoT
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl text-white/90 font-light mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            IoT Device Security & Micro-Segmentation Platform
          </motion.p>

          <motion.p
            className="text-lg text-white/70 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Automatically discover, profile, and isolate every IoT device on your
            network
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-6 text-center"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Team Roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center cursor-pointer"
              >
                <motion.div
                  className="text-5xl mb-4"
                  animate={{
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  {role.icon}
                </motion.div>
                <div
                  className={`text-lg font-semibold bg-linear-to-r ${role.color} bg-clip-text text-transparent`}
                >
                  {role.title}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="glass rounded-3xl p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            12-Month Journey
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.7 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 border border-white/20"
              >
                <div className="text-white/50 text-xs mb-1">Phase {index}</div>
                <div className="text-white font-semibold">{phase}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Core Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8">
            Core Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.2 + index * 0.15 }}
                whileHover={{ y: -10 }}
                className="glass rounded-2xl p-6"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 font-bold text-lg px-12 py-4 rounded-full shadow-2xl hover:shadow-white/50 transition-shadow"
          >
            Let's Build This Together 🚀
          </motion.button>
          <p className="text-white/60 mt-4 text-sm">Target Launch: Q1 2027</p>
        </motion.div>
      </div>
    </div>
  );
}

export default SecureIoTLanding;
