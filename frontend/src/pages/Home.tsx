import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiPlantLine,
  RiScanLine,
  RiShieldCheckLine,
  RiFlashlightLine,
  RiUploadCloud2Line,
  RiCpuLine,
  RiStethoscopeLine,
  RiLeafLine,
  RiSeedlingLine,
  RiBarChartBoxLine,
  RiTeamLine,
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

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background mesh */}
      <div className="mesh-bg" />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Decorative shapes */}
        <div className="floating-shape w-96 h-96 bg-primary-400 -top-20 -right-20 animate-float" />
        <div className="floating-shape w-72 h-72 bg-emerald-400 -bottom-10 -left-10 animate-float-slow" />
        <div className="floating-shape w-48 h-48 bg-teal-400 top-1/2 left-1/3 animate-float-slower" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeInUp} className="mb-3">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold">
                  <RiCpuLine className="mr-1.5 h-4 w-4" />
                  AI-Powered Agriculture
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-gray-900 leading-tight mb-6"
              >
                AI Powered{' '}
                <span className="gradient-text">Plant Disease</span>{' '}
                Detection
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-xl"
              >
                Upload a leaf image and instantly detect plant diseases using
                artificial intelligence. Get treatment recommendations and protect your crops.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <Link
                  to="/detect"
                  className="btn-primary flex items-center space-x-2 text-lg"
                >
                  <RiScanLine className="h-5 w-5" />
                  <span>Start Detection</span>
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 rounded-xl font-semibold text-primary-700 bg-primary-50 hover:bg-primary-100 transition-all duration-300 border border-primary-200 text-lg"
                >
                  Learn More
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-8 mt-12">
                {[
                  { value: '50+', label: 'Diseases Detected' },
                  { value: '95%', label: 'Accuracy Rate' },
                  { value: '10K+', label: 'Scans Completed' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-display font-bold gradient-text">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Floating cards */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              {/* Main visual */}
              <div className="relative">
                {/* Large center card */}
                <motion.div
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="glass-card rounded-3xl p-8 max-w-sm mx-auto"
                >
                  <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-glow-lg">
                    <RiPlantLine className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-800 text-center mb-2">
                    Tomato Leaf Analysis
                  </h3>
                  <div className="flex items-center justify-center space-x-2 mb-4">
                    <span className="text-sm text-gray-500">Confidence:</span>
                    <span className="text-sm font-bold text-primary-600">97.3%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '97%' }}
                      transition={{ duration: 2, delay: 1 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary-400 to-emerald-500"
                    />
                  </div>
                  <p className="text-xs text-center mt-2 text-gray-500">Early Blight Detected</p>
                </motion.div>

                {/* Floating mini card 1 */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute -top-4 -left-4 glass-card rounded-2xl p-4 shadow-glass w-44"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                      <RiShieldCheckLine className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-700">Healthy</p>
                      <p className="text-xs text-gray-400">Corn Leaf</p>
                    </div>
                  </div>
                </motion.div>

                {/* Floating mini card 2 */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-4 -right-4 glass-card rounded-2xl p-4 shadow-glass w-48"
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                      <RiStethoscopeLine className="h-4 w-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-700">Treatment Ready</p>
                      <p className="text-xs text-gray-400">Apple Scab</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-block text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
              Simple Process
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-display font-bold text-gray-900 mb-4">
              How It Works
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-gray-500 max-w-2xl mx-auto">
              Three simple steps to detect plant diseases and get expert treatment advice.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />

            {[
              {
                step: '01',
                icon: RiUploadCloud2Line,
                title: 'Upload Leaf',
                desc: 'Take a clear photo of the affected plant leaf and upload it to our platform.',
                color: 'from-primary-400 to-emerald-500',
              },
              {
                step: '02',
                icon: RiCpuLine,
                title: 'AI Detection',
                desc: 'Our advanced AI model analyzes the leaf image and identifies disease patterns.',
                color: 'from-emerald-400 to-teal-500',
              },
              {
                step: '03',
                icon: RiStethoscopeLine,
                title: 'Get Treatment',
                desc: 'Receive detailed diagnosis, treatment suggestions, and prevention tips.',
                color: 'from-teal-400 to-cyan-500',
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="glass-card rounded-3xl p-8 text-center hover:shadow-glass-lg transition-all duration-300">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-6 shadow-glow`}>
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="text-xs font-bold text-primary-400 tracking-widest uppercase">
                    Step {item.step}
                  </span>
                  <h3 className="text-xl font-display font-bold text-gray-800 mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-block text-sm font-semibold text-primary-600 bg-primary-50 px-4 py-1.5 rounded-full mb-4">
              Features
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-display font-bold text-gray-900 mb-4">
              Why Choose Krishi Sahayak
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-gray-500 max-w-2xl mx-auto">
              Powered by cutting-edge AI models to deliver accurate, instant disease detection.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: RiFlashlightLine,
                title: 'Instant Detection',
                desc: 'Get results in seconds with our optimized AI pipeline.',
                gradient: 'from-yellow-400 to-orange-500',
              },
              {
                icon: RiCpuLine,
                title: 'AI Powered Analysis',
                desc: 'Deep learning models trained on thousands of plant images.',
                gradient: 'from-primary-400 to-emerald-500',
              },
              {
                icon: RiStethoscopeLine,
                title: 'Treatment Advice',
                desc: 'Expert-backed treatment recommendations for detected diseases.',
                gradient: 'from-blue-400 to-cyan-500',
              },
              {
                icon: RiShieldCheckLine,
                title: 'Crop Protection',
                desc: 'Early detection helps prevent disease spread and maximize yield.',
                gradient: 'from-purple-400 to-pink-500',
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-3xl p-7 hover:shadow-glass-lg transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-display font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== AGRICULTURE BENEFITS ===== */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
          >
            <div className="gradient-bg-animated rounded-3xl p-12 sm:p-16 text-white relative overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <motion.span variants={fadeInUp} className="inline-block text-sm font-semibold text-primary-100 bg-white/15 backdrop-blur-sm px-4 py-1.5 rounded-full mb-4">
                    For Farmers
                  </motion.span>
                  <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-display font-bold mb-6">
                    Empowering Indian Agriculture
                  </motion.h2>
                  <motion.p variants={fadeInUp} className="text-lg text-primary-100 leading-relaxed mb-8">
                    Krishi Sahayak bridges the gap between advanced technology and traditional farming.
                    Our AI helps farmers identify plant diseases early, reducing crop losses and increasing productivity.
                  </motion.p>
                  <motion.div variants={fadeInUp}>
                    <Link
                      to="/detect"
                      className="inline-flex items-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                    >
                      <RiScanLine className="mr-2 h-5 w-5" />
                      Try It Now
                    </Link>
                  </motion.div>
                </div>

                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-2 gap-4"
                >
                  {[
                    { icon: RiLeafLine, title: 'Crop Health', desc: 'Monitor crop health status' },
                    { icon: RiSeedlingLine, title: 'Early Detection', desc: 'Catch diseases early' },
                    { icon: RiBarChartBoxLine, title: 'Higher Yield', desc: 'Maximize harvest output' },
                    { icon: RiTeamLine, title: 'Community', desc: 'Support for all farmers' },
                  ].map((item) => (
                    <motion.div
                      key={item.title}
                      variants={fadeInUp}
                      className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/15 transition-colors duration-300"
                    >
                      <item.icon className="h-8 w-8 text-primary-200 mb-3" />
                      <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-primary-200">{item.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden relative"
          >
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-100 rounded-full translate-y-1/2 -translate-x-1/2 opacity-20" />

            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              {/* Left: Text Content */}
              <div className="text-center lg:text-left">
                <motion.div variants={fadeInUp} className="mb-6 flex items-center space-x-2 justify-center lg:justify-start">
                  <RiGlobalLine className="h-8 w-8 text-emerald-600" />
                </motion.div>
                <motion.h2 
                  variants={fadeInUp} 
                  className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6"
                >
                  Ready to protect your crops?
                </motion.h2>
                <motion.p 
                  variants={fadeInUp} 
                  className="text-lg text-gray-600 mb-8 max-w-xl lg:mx-0 mx-auto leading-relaxed"
                >
                  Properly upload your plant leaf images to our AI-powered detection system. Get instant disease diagnosis and expert treatment recommendations to protect your harvest.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link
                    to="/detect"
                    className="btn-primary inline-flex items-center justify-center space-x-2 text-lg px-8 py-4"
                  >
                    <RiPlantLine className="h-5 w-5" />
                    <span>Start Detection Free</span>
                  </Link>
                  <Link
                    to="/about"
                    className="px-8 py-4 rounded-xl font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition-all duration-300 border border-emerald-200 inline-flex items-center justify-center space-x-2"
                  >
                    <RiLeafLine className="h-5 w-5" />
                    <span>Learn More</span>
                  </Link>
                </motion.div>
              </div>

              {/* Right: Plant Image */}
              <motion.div
                variants={fadeInUp}
                className="flex justify-center"
              >
                <div className="relative w-full max-w-md h-96 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 shadow-2xl overflow-hidden">
                  {/* Floating shadow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl blur-2xl opacity-20 -z-10" />
                  
                  <motion.div
                    animate={{ y: [0, -20, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <img
                      src="/assets/plant-image.png"
                      alt="Healthy potatoes and plants - Ready to protect your crops"
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
