import { RevealOnScroll } from "./RevealOnScroll";
// Import Icons for Visual Enhancement
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaServer, FaCode, FaGraduationCap } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiRedis, SiMongoose } from 'react-icons/si';
import { MdOutlineWork } from 'react-icons/md';
import { IoIosInfinite } from 'react-icons/io';

export const About = () => {
    // Helper function to pair skill names with appropriate icons
    const getSkillConfig = (skill) => {
        switch (skill.toUpperCase()) {
            case "HTML": return { icon: FaHtml5, color: "text-orange-500", bg: "bg-orange-500/10" };
            case "CSS": return { icon: FaCss3Alt, color: "text-blue-500", bg: "bg-blue-500/10" };
            case "JAVASCRIPT": return { icon: FaJs, color: "text-yellow-400", bg: "bg-yellow-400/10" };
            case "TYPESCRIPT": return { icon: SiTypescript, color: "text-blue-600", bg: "bg-blue-600/10" };
            case "REACT": return { icon: FaReact, color: "text-cyan-400", bg: "bg-cyan-400/10" };
            case "TAILWIND CSS": return { icon: SiTailwindcss, color: "text-sky-500", bg: "bg-sky-500/10" };
            case "NODE": return { icon: FaNodeJs, color: "text-green-500", bg: "bg-green-500/10" };
            case "EXPRESS": return { icon: FaServer, color: "text-white", bg: "bg-white/10" };
            case "MONGODB": return { icon: SiMongodb, color: "text-green-600", bg: "bg-green-600/10" };
            case "REDIS": return { icon: SiRedis, color: "text-red-600", bg: "bg-red-600/10" };
            case "WEBSOCKET": return { icon: IoIosInfinite, color: "text-teal-400", bg: "bg-teal-400/10" };
            case "WEBRTC": return { icon: FaCode, color: "text-purple-400", bg: "bg-purple-400/10" };
            case "MONGOOSE": return { icon: SiMongoose, color: "text-green-400", bg: "bg-green-400/10" };
            default: return { icon: 'span', color: "text-gray-300", bg: "bg-gray-700/50" };
        }
    };

    const frontendSkills = [
        "HTML", "CSS", "JAVASCRIPT", "TYPESCRIPT", "REACT", "TAILWIND CSS"
    ];
    const backendSkills = [
        "NODE", "EXPRESS", "MONGODB", "REDIS", "WEBSOCKET", "WEBRTC", "MONGOOSE"
    ];

    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20 bg-gray-950"> {/* Reverted to a darker bg-gray-950 */}
            <RevealOnScroll>
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        {/* Reverted to original gradient from-blue-500 to-cyan-400 */}
                        About Me
                    </h2>
                    
                    {/* Main Description Card */}
                    <div className="rounded-2xl p-8 border border-white/10 bg-gray-800/50 shadow-xl shadow-cyan-900/10 mb-12 transition-all duration-300 hover:shadow-cyan-500/20">
                        <p className="text-gray-200 text-lg mb-0 leading-relaxed text-center">
                                                   Passionate developer with expertise in building scalable web applications and creating innovative solutions.
                        </p>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Frontend Skills */}
                        <div className="rounded-xl p-6 bg-gray-800/40 border border-blue-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10">
                            <h3 className="text-2xl font-bold mb-4 flex items-center text-blue-400">
                                <FaReact className="mr-3" /> Frontend Expertise
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {frontendSkills.map((tech) => {
                                    const config = getSkillConfig(tech);
                                    const Icon = config.icon;
                                    return (
                                        <span 
                                            key={tech}
                                            className={`flex items-center ${config.bg} ${config.color} py-1.5 px-4 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.03]`}
                                        >
                                            <Icon className="w-4 h-4 mr-1.5" />
                                            {tech}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Backend Skills */}
                        <div className="rounded-xl p-6 bg-gray-800/40 border border-green-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-500/10">
                            <h3 className="text-2xl font-bold mb-4 flex items-center text-green-400">
                                <FaServer className="mr-3" /> Backend & Database
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {backendSkills.map((tech) => {
                                    const config = getSkillConfig(tech);
                                    const Icon = config.icon;
                                    return (
                                        <span 
                                            key={tech}
                                            className={`flex items-center ${config.bg} ${config.color} py-1.5 px-4 rounded-full text-sm font-medium transition-all duration-200 hover:scale-[1.03]`}
                                        >
                                            <Icon className="w-4 h-4 mr-1.5" />
                                            {tech}
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Education and Experience Timeline Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        {/* Education */}
                        <div className="p-6 rounded-xl border-white/10 border bg-gray-800/40 transition-all duration-300 hover:border-purple-400/50">
                            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
                                <FaGraduationCap className="mr-3 text-purple-400" /> Education
                            </h3>
                            <div className="space-y-6 border-l-2 border-purple-400/50 pl-4">
                                <div className="relative">
                                    <span className="absolute -left-[10.5px] top-0 w-5 h-5 bg-purple-500 rounded-full border-2 border-gray-900"></span>
                                    <h4 className="text-lg font-semibold text-white mb-1">B.Tech in Electronics and Communication</h4>
                                    <p className="text-purple-400 text-sm font-medium">2023 – 2027 | SJBIT University</p>
                                    <ul className="mt-2 text-gray-400 space-y-1 text-sm">
                                        <li>Focused on Data Structures and Web Development.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Work Experience */}
                        <div className="p-6 rounded-xl border-white/10 border bg-gray-800/40 transition-all duration-300 hover:border-cyan-400/50">
                            <h3 className="text-2xl font-bold mb-6 text-white flex items-center">
                                <MdOutlineWork className="mr-3 text-cyan-400" /> Work Experience
                            </h3>
                            <div className="space-y-6 border-l-2 border-cyan-400/50 pl-4">
                                <div className="relative">
                                    <span className="absolute -left-[10.5px] top-0 w-5 h-5 bg-cyan-500 rounded-full border-2 border-gray-900"></span>
                                    <h4 className="text-lg font-semibold text-white mb-1">Independent Developer</h4>
                                    <p className="text-cyan-400 text-sm font-medium">2024 – Present</p>
                                    <ul className="mt-2 text-gray-400 space-y-2 text-sm">
                                        <li className="flex items-start">
                                            <span className="text-cyan-400 mr-2 mt-1">•</span>
                                            <span>Building real-world clones (Swiggy, LeetCode) to master **System Design** and **User Workflows**.</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="text-cyan-400 mr-2 mt-1">•</span>
                                            <span>Developed a **DSA Visualizer** to strengthen algorithm understanding and frontend logic.</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};