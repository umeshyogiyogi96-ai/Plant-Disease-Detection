import { Link } from 'react-router-dom';
import { RiPlantLine, RiGithubFill, RiTwitterXFill, RiLinkedinFill } from 'react-icons/ri';

export default function Footer() {
    return (
        <footer className="relative overflow-hidden">
            {/* Gradient top border */}
            <div className="h-px gradient-bg w-full" />

            <div className="bg-gray-900/95 backdrop-blur-xl text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid md:grid-cols-3 gap-12">
                        {/* Brand */}
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                                    <RiPlantLine className="h-6 w-6 text-white" />
                                </div>
                                <span className="text-xl font-display font-bold">Krishi Sahayak</span>
                                <span className="text-lg">🌿</span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Empowering farmers with AI-powered plant disease detection. Protect your crops and maximize your harvest.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                                Quick Links
                            </h3>
                            <div className="space-y-3">
                                <Link to="/" className="block text-gray-400 hover:text-primary-400 transition-colors text-sm">
                                    Home
                                </Link>
                                <Link to="/detect" className="block text-gray-400 hover:text-primary-400 transition-colors text-sm">
                                    Detect Disease
                                </Link>
                                <Link to="/about" className="block text-gray-400 hover:text-primary-400 transition-colors text-sm">
                                    About Us
                                </Link>
                            </div>
                        </div>

                        {/* Connect */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
                                Connect
                            </h3>
                            <div className="flex space-x-3">
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                                >
                                    <RiGithubFill className="h-5 w-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                                >
                                    <RiTwitterXFill className="h-5 w-5" />
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-primary-600 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                                >
                                    <RiLinkedinFill className="h-5 w-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-800 mt-12 pt-8">
                        <p className="text-center text-sm text-gray-500">
                            © {new Date().getFullYear()} Krishi Sahayak. Built with 💚 for Indian farmers.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
