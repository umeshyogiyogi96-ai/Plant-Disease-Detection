import { motion } from 'framer-motion';
import { DiseaseResult } from '../types/disease';
import {
  RiCheckboxCircleLine,
  RiAlertLine,
  RiStethoscopeLine,
  RiShieldCheckLine,
  RiPlantLine,
  RiPercentLine,
} from 'react-icons/ri';

interface ResultCardProps {
  result: DiseaseResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  const confidencePercentage = Math.round(result.confidence * 100);
  const isHealthy = result.disease.toLowerCase().includes('healthy');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="glass-card rounded-3xl p-8 sm:p-10 max-w-3xl mx-auto"
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200/50"
      >
        <div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-800 mb-1">
            Detection Results
          </h2>
          <p className="text-gray-500 text-sm">Analysis completed successfully ✨</p>
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
          className={`w-16 h-16 rounded-2xl flex items-center justify-center ${isHealthy
            ? 'bg-gradient-to-br from-green-400 to-emerald-500 shadow-glow'
            : 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
            }`}
        >
          {isHealthy ? (
            <RiCheckboxCircleLine className="h-8 w-8 text-white" />
          ) : (
            <RiAlertLine className="h-8 w-8 text-white" />
          )}
        </motion.div>
      </motion.div>

      <div className="space-y-5">
        {/* Disease Name */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
              <RiPlantLine className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Detected Disease
            </h3>
          </div>
          <p className={`text-2xl font-display font-bold ${isHealthy ? 'text-primary-600' : 'text-amber-600'}`}>
            {result.disease}
          </p>
        </motion.div>

        {/* Confidence */}
        <motion.div variants={itemVariants} className="glass rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center">
              <RiPercentLine className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
              Confidence Score
            </h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePercentage}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.6 }}
                  className={`h-full rounded-full ${confidencePercentage >= 80
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                    : confidencePercentage >= 60
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-500'
                      : 'bg-gradient-to-r from-orange-400 to-red-500'
                    }`}
                />
              </div>
            </div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-2xl font-display font-bold text-gray-800 min-w-[4rem] text-right"
            >
              {confidencePercentage}%
            </motion.span>
          </div>
        </motion.div>

        {/* Treatment */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl p-6 bg-gradient-to-br from-primary-50 to-emerald-50 border border-primary-100/50"
        >
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center flex-shrink-0 shadow-glow mt-0.5">
              <RiStethoscopeLine className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary-700 uppercase tracking-wider mb-2">
                Treatment Suggestion
              </h3>
              <p className="text-gray-700 leading-relaxed">{result.treatment}</p>
            </div>
          </div>
        </motion.div>

        {/* Prevention */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100/50"
        >
          <div className="flex items-start space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(59,130,246,0.3)] mt-0.5">
              <RiShieldCheckLine className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-blue-700 uppercase tracking-wider mb-2">
                Prevention Tips
              </h3>
              <p className="text-gray-700 leading-relaxed">{result.prevention}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
