import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiPlantLine,
  RiCrosshair2Line,
  RiCpuLine,
  RiTeamLine,
  RiLeafLine,
  RiShieldCheckLine,
  RiMoneyDollarCircleLine,
  RiScanLine,
  RiHeartLine,
  RiGlobalLine,
} from 'react-icons/ri';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden"
    >
      {/* Background */}
      <div className="mesh-bg" />
      <div className="floating-shape w-96 h-96 bg-primary-400 -top-20 -right-20 animate-float" />
      <div className="floating-shape w-64 h-64 bg-emerald-400 top-1/3 -left-10 animate-float-slow" />

      {/* ===== HERO ===== */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.span variants={fadeInUp} className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
              <RiHeartLine className="mr-1.5 h-4 w-4" />
              About Us
            </motion.span>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6">
              About{' '}
              <span className="gradient-text">Krishi Sahayak</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-gray-500 leading-relaxed">
              Your intelligent farming companion for plant disease detection and
              management, built with cutting-edge AI technology.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ===== MISSION ===== */}
      <section className="relative z-10 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="glass-card rounded-3xl p-8 sm:p-12 mb-12">
              <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0 shadow-glow">
                  <RiPlantLine className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-4">
                    Our Mission
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    Krishi Sahayak is dedicated to empowering farmers with cutting-edge artificial intelligence
                    technology to detect and manage plant diseases efficiently. We believe that early detection
                    is key to protecting crops and ensuring food security for communities worldwide. Our goal is to
                    democratize access to advanced agricultural diagnostics.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Goal & Technology Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 mb-12"
          >
            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-8 hover:shadow-glass-lg transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-emerald-500 flex items-center justify-center shadow-glow">
                  <RiCrosshair2Line className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900">Our Goal</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To make advanced agricultural technology accessible to all farmers, regardless of their
                location or resources. We aim to reduce crop losses and increase agricultural productivity
                through intelligent disease management and data-driven insights.
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              whileHover={{ y: -5 }}
              className="glass-card rounded-3xl p-8 hover:shadow-glass-lg transition-all duration-300"
            >
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                  <RiCpuLine className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold text-gray-900">Technology</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our system uses state-of-the-art deep learning models powered by TensorFlow and enhanced with
                Google Gemini AI for treatment recommendations. The AI is trained to accurately identify
                various plant diseases from leaf images and delivers precise treatment advice.
              </p>
            </motion.div>
          </motion.div>

          {/* How We Help */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12">
              <span className="inline-block text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
                Impact
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-900 mb-4">
                How We Help Farmers
              </h2>
              <p className="text-gray-500 max-w-xl mx-auto">
                Making advanced technology work for everyone in agriculture.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                {
                  icon: RiLeafLine,
                  title: 'Early Detection',
                  desc: 'Identify diseases before they spread, saving time, resources, and entire harvests.',
                  gradient: 'from-primary-400 to-emerald-500',
                },
                {
                  icon: RiShieldCheckLine,
                  title: 'Expert Guidance',
                  desc: 'Receive scientifically-backed treatment recommendations and prevention strategies.',
                  gradient: 'from-blue-400 to-cyan-500',
                },
                {
                  icon: RiMoneyDollarCircleLine,
                  title: 'Cost Effective',
                  desc: 'Reduce unnecessary pesticide use and optimize crop management for better ROI.',
                  gradient: 'from-amber-400 to-orange-500',
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass-card rounded-3xl p-7 hover:shadow-glass-lg transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-gray-800 mb-2">{item.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-16"
          >
            <motion.div variants={fadeInUp} className="glass-card rounded-3xl p-8 sm:p-10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { value: '50+', label: 'Diseases Detected', icon: RiScanLine },
                  { value: '95%', label: 'Accuracy Rate', icon: RiCrosshair2Line },
                  { value: '10K+', label: 'Scans Done', icon: RiCpuLine },
                  { value: '5K+', label: 'Farmers Helped', icon: RiTeamLine },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    variants={fadeInUp}
                    className="text-center"
                  >
                    <stat.icon className="h-8 w-8 text-primary-500 mx-auto mb-2" />
                    <p className="text-3xl font-display font-bold gradient-text">{stat.value}</p>
                    <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Banner */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-16"
          >
            <motion.div
              variants={fadeInUp}
              className="gradient-bg-animated rounded-3xl p-10 sm:p-14 text-white text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <RiGlobalLine className="h-10 w-10 text-primary-200 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-display font-bold mb-3">
                  Join Thousands of Farmers
                </h2>
                <p className="text-primary-100 text-lg mb-8 max-w-lg mx-auto">
                  Start protecting your crops today with AI-powered disease detection.
                </p>
                <Link
                  to="/detect"
                  className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-x-2"
                >
                  <RiPlantLine className="h-5 w-5" />
                  <span>Get Started</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
