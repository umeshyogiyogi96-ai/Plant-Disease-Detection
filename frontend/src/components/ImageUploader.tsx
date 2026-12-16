import { useState, useRef, DragEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiUploadCloud2Line, RiCloseLine, RiImageAddLine } from 'react-icons/ri';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedImage: File | null;
  onClearImage: () => void;
}

export default function ImageUploader({ onImageSelect, selectedImage, onClearImage }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleClear = () => {
    setPreview(null);
    onClearImage();
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!preview ? (
          <motion.div
            key="uploader"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                relative rounded-2xl p-12 text-center cursor-pointer
                transition-all duration-300 overflow-hidden
                border-2 border-dashed
                ${isDragging
                  ? 'border-primary-400 bg-primary-50/50 shadow-glow'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50/30'
                }
              `}
            >
              {/* Background decorative elements */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="floating-shape w-32 h-32 bg-primary-400 top-0 right-0" />
                <div className="floating-shape w-24 h-24 bg-emerald-400 bottom-0 left-0" />
              </div>

              <div className="relative z-10">
                <motion.div
                  animate={isDragging ? { scale: 1.1, y: -5 } : { y: [0, -8, 0] }}
                  transition={isDragging ? { duration: 0.2 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-auto w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mb-6 shadow-glow"
                >
                  <RiUploadCloud2Line className="h-10 w-10 text-white" />
                </motion.div>

                <h3 className="text-xl font-display font-bold text-gray-800 mb-2">
                  Drop your plant leaf image here
                </h3>
                <p className="text-gray-500 mb-4">
                  or{' '}
                  <span className="text-primary-600 font-semibold hover:underline">
                    browse files
                  </span>
                </p>

                <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                  <span className="flex items-center space-x-1 bg-gray-100 px-3 py-1.5 rounded-full">
                    <RiImageAddLine className="h-3 w-3" />
                    <span>JPG</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-gray-100 px-3 py-1.5 rounded-full">
                    <RiImageAddLine className="h-3 w-3" />
                    <span>PNG</span>
                  </span>
                  <span className="flex items-center space-x-1 bg-gray-100 px-3 py-1.5 rounded-full">
                    <RiImageAddLine className="h-3 w-3" />
                    <span>JPEG</span>
                  </span>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative group"
          >
            <div className="rounded-2xl overflow-hidden shadow-glass-lg border border-white/50">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-80 sm:h-96 object-contain bg-gradient-to-br from-gray-50 to-gray-100"
              />
              {/* Glassmorphism overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClear}
              className="absolute top-4 right-4 w-10 h-10 bg-red-500 hover:bg-red-600 text-white rounded-xl flex items-center justify-center shadow-lg transition-colors duration-200"
            >
              <RiCloseLine className="h-5 w-5" />
            </motion.button>
            <div className="absolute bottom-4 left-4 glass rounded-xl px-4 py-2">
              <p className="text-sm font-medium text-gray-700">
                📎 {selectedImage?.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
