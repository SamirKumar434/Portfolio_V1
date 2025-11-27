import { RevealOnScroll } from "./RevealOnScroll"
import { FaXTwitter, FaLinkedin, FaGithub } from "react-icons/fa6"; // Added FaGithub
import { MdEmail } from "react-icons/md";

export const Contact = () => {
    // === CONFIGURATION: Update these details ===
    const contactLinks = [
        // {
        //     icon: MdEmail,
        //     name: "Email Address",
        //     href: "mailto:your.email@gmail.com", // REPLACE THIS
        //     color: "text-red-400",
        //     bg: "bg-red-500/10",
        // },
        // {
        //     icon: FaLinkedin,
        //     name: "LinkedIn",
        //     detail: "LinkedIn Profile",
        //     href: "your linkedin profile", // REPLACE THIS
        //     color: "text-blue-500",
        //     bg: "bg-blue-500/10",
        // },
        {
            icon: FaXTwitter,
            name: "Twitter (X)",
            href: "https://x.com/Samir_kumar19?t=59IZjgWvM2UOMVTwaPKoDw&s=08",
            color: "text-white",
            bg: "bg-white/10",
        },
        {
            icon: FaGithub,
            name: "GitHub",
            detail: "Code Repository",
            href: "https://github.com/SamirKumar434",
            color: "text-cyan-400",
            bg: "bg-cyan-500/10",
        }
    ];
    // ===========================================

    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Contact Me
                    </h2>
                    <p className="text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
                        I'm currently open for new projects and opportunities. Let's build something great together!
                    </p>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Side - Interactive Contact Methods */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-white mb-4">Connect Directly</h3>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {contactLinks.map((link, index) => (
                                    <a
                                        key={index}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`p-5 rounded-xl border border-white/10 flex flex-col items-start transition-all duration-300 
                                                   hover:bg-gray-800/50 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10`}
                                    >
                                        <div className={`w-12 h-12 ${link.bg} rounded-full flex items-center justify-center mb-3`}>
                                            <link.icon className={`w-6 h-6 ${link.color}`} />
                                        </div>
                                        <p className="text-lg font-semibold text-white">{link.name}</p>
                                        <p className="text-sm text-gray-400 mt-1">{link.detail}</p>
                                    </a>
                                ))}
                            </div>
                        </div>
                        
                        {/* Right Side - Contact Form */}
                        <div className="p-8 rounded-xl bg-gray-800/30 border border-white/10 hover:shadow-2xl transition-all duration-300 hover:shadow-cyan-400/5">
                            <h3 className="text-2xl font-bold mb-6 text-white">Send a Message</h3>
                            <form className="space-y-6">
                                <div>
                                    <input 
                                        type="text" 
                                        id="name" 
                                        name="name" 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Your Name" 
                                    />
                                </div>
                                <div>
                                    <input 
                                        type="email" 
                                        id="email" 
                                        name="email" 
                                        required 
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Your Email" 
                                    />
                                </div>
                                <div>
                                    <textarea
                                        id="message" 
                                        name="message" 
                                        required 
                                        rows={5} 
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                                        placeholder="Your Message (briefly tell me about your project)" 
                                    />
                                </div>
                                <button 
                                    type="submit" 
                                    className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold shadow-lg transition-all duration-300 
                                               hover:bg-blue-600 hover:shadow-[0_4px_20px_rgba(59,130,246,0.5)] transform hover:-translate-y-px"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    )
}