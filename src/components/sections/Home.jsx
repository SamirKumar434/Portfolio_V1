import { RevealOnScroll } from "./RevealOnScroll";
import { FaDownload, FaArrowRight } from "react-icons/fa"; // Icons for CTAs

export const Home = () => {
    return (
        <section
            id="home"
            // Using bg-gray-950 for consistency with other dark sections
            className="min-h-screen flex items-center justify-center relative bg-gray-950 overflow-hidden" 
        >
            {/* Subtle Background Decoration (Kept for visual depth) */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-500/10 blur-[100px] animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-400/10 blur-[100px] animate-pulse-slow delay-500"></div>
            </div>
            
            <RevealOnScroll>
                <div className="text-center z-10 px-4 max-w-4xl mx-auto">
                    
                    {/* 🌟 ORIGINAL H1 TEXT CONTENT RESTORED 🌟 */}
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 loading-right">
                        <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                            Hi, I'm Samir 
                        </span>
                    </h1>
                    
                    {/* 🌟 ORIGINAL P TEXT CONTENT RESTORED 🌟 */}
                    <p className="text-gray-300 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
                        I'm a full stack developer who loves crafting clean, scalable web applications. My goal is to build solutions that offer both exceptional performance and delightful user experience.
                    </p>
                    
                    {/* Call-to-Action Buttons (Enhanced UI/Styling) */}
                    <div className="flex justify-center space-x-4 sm:space-x-6">
                        
                        {/* View Projects Button (Primary CTA) */}
                     <a 
    href="#projects" 
    onClick={(e) => {
        e.preventDefault();
        document.querySelector('#projects').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }}
    className="inline-flex items-center bg-blue-600 text-white py-3 px-6 rounded-full font-medium transition-all duration-300 
               shadow-lg shadow-blue-500/40 transform hover:scale-[1.03] hover:bg-blue-700 cursor-pointer"
>
    View Projects
    <FaArrowRight className="ml-2 w-4 h-4" />
</a>
                        
                        {/* Contact Me Button (Secondary CTA) */}
                        <a 
                            href="#contact" 
                            className="inline-flex items-center border-2 border-cyan-400 text-cyan-400 py-3 px-6 rounded-full font-medium transition-all duration-300 
                                       hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/20"
                        >
                            Contact me
                            <FaDownload className="ml-2 w-4 h-4" /> 
                        </a>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};