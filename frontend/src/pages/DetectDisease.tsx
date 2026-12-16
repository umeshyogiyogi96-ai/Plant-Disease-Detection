import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageUploader from '../components/ImageUploader';
import ResultCard from '../components/ResultCard';
import Loader from '../components/Loader';
import { detectDisease } from '../services/api';
import { DiseaseResult } from '../types/disease';
import {
  RiAlertLine,
  RiScanLine,
  RiRefreshLine,
  RiPlantLine,
} from 'react-icons/ri';

export default function DetectDisease() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    setSelectedImage(file);
    setResult(null);
    setError(null);
  };

  const handleClearImage = () => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
  };

  const handleDetect = async () => {
    if (!selectedImage) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await detectDisease(selectedImage);
      setResult(data);
    } catch (err) {
      // Display the exact backend message (e.g. "No leaf is found.")
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to analyze the image. Please make sure the backend server is running.';
      setError(message);
      console.error('Detection error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen relative py-12 sm:py-20"
    >
      {/* Background mesh */}
      <div className="mesh-bg" />

      {/* Decorative shapes */}
      <div className="floating-shape w-80 h-80 bg-primary-400 -top-20 -right-20 animate-float" />
      <div className="floating-shape w-64 h-64 bg-emerald-400 bottom-20 -left-10 animate-float-slow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-4">
            <RiPlantLine className="mr-1.5 h-4 w-4" />
            AI Detection
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-gray-900 mb-3">
            Detect{' '}
            <span className="gradient-text">Plant Disease</span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Upload an image of a plant leaf and our AI will analyze it for diseases instantly.
          </p>
        </motion.div>

        {/* Upload Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-card rounded-3xl p-6 sm:p-10 mb-8"
        >
          <ImageUploader
            onImageSelect={handleImageSelect}
            selectedImage={selectedImage}
            onClearImage={handleClearImage}
          />

          <AnimatePresence>
            {selectedImage && !loading && !result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-8 text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDetect}
                  className="btn-primary inline-flex items-center space-x-2 text-lg animate-pulse-glow"
                >
                  <RiScanLine className="h-5 w-5" />
                  <span>Analyze Image</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Loading State */}
        <AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card rounded-3xl mb-8"
            >
              <Loader />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error State */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="rounded-2xl p-6 bg-red-50 border border-red-100 mb-8"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                  <RiAlertLine className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-800 mb-1">Detection Failed</h3>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ResultCard result={result} />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleClearImage}
                  className="inline-flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-gray-600 bg-white/60 backdrop-blur-sm border border-gray-200 hover:bg-white/80 transition-all duration-300 shadow-card hover:shadow-card-hover"
                >
                  <RiRefreshLine className="h-5 w-5" />
                  <span>Analyze Another Image</span>
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
