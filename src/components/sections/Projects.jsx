import { RevealOnScroll } from "./RevealOnScroll";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FaCodeBranch, FaLaptopCode, FaReact, FaNodeJs } from "react-icons/fa6";

export const Projects = () => {
    const projectsData = [
        {
            title: "AlgoFlick",
            description: "DSA visualizer that demonstrates algorithms like Sorting, Searching, Stack, Queue, etc., all in real-time with interactive animations. This project emphasizes frontend logic and state management.",
            tech: [
                { name: "ReactJS", icon: FaReact, color: "text-cyan-400" }, 
                { name: "JavaScript", icon: FaNodeJs, color: "text-yellow-400" },
                { name: "TailwindCSS", icon: FaCodeBranch, color: "text-sky-400" },
            ],
            liveLink: "https://visualize-algoflick.netlify.app/",
            codeLink: "https://github.com/SamirKumar434/AlgoFlick",
            image: "/images/AlgoFlick.png",
            imageAlt: "AlgoFlick Project",
            iconBg: "bg-blue-500/10",
            inProgress: false
        },
        {
            title: "Swiggy Clone",
            description: "A responsive and feature-rich food delivery frontend, built using React.js. The application fetches live restaurant data directly from Swiggy's public API, showcasing robust API integration and modern UI principles.",
            tech: [
                { name: "HTML", icon: FaCodeBranch, color: "text-orange-500" },
                { name: "JavaScript", icon: FaNodeJs, color: "text-yellow-400" },
                { name: "ReactJS", icon: FaReact, color: "text-cyan-400" },
                { name: "TailwindCSS", icon: FaCodeBranch, color: "text-sky-400" }
            ],
            liveLink: "https://swiggy-frontened-reactjs.vercel.app/",
            codeLink: "https://github.com/SamirKumar434/Swiggy_Clone",
            image: "/images/swiggy.png",
            imageAlt: "Swiggy Clone Project",
            iconBg: "bg-green-500/10",
            inProgress: false
        },
        {
            title: "LeetCode Clone",
            description: "A full-stack coding platform clone featuring problem-solving, code execution, and user submissions. Focuses heavily on backend infrastructure, database design, and real-time execution environment simulation.",
            tech: [
                { name: "React", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: FaCodeBranch, color: "text-green-600" },
                { name: "Express", icon: FaCodeBranch, color: "text-white" },
                { name: "TailwindCSS", icon: FaCodeBranch, color: "text-sky-400" }
            ],
            liveLink: "#",
            codeLink: "#",
            mainIcon: FaCodeBranch,
            iconColor: "text-purple-500",
            iconBg: "bg-purple-500/10",
            inProgress: true
        },
    ];

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-20 bg-gray-950">
            <RevealOnScroll>
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Featured Projects
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projectsData.map((project, index) => (
                            <div 
                                key={index}
                                className="group flex flex-col bg-gray-800/40 rounded-xl border border-white/10 overflow-hidden 
                                           hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-[0_10px_40px_rgba(59,130,246,0.2)] transition-all duration-300"
                            >
                                {/* Image Area */}
                                <div className={`h-40 ${project.iconBg} border-b border-white/10 overflow-hidden`}>
                                    {project.image ? (
                                        <img 
                                            src={project.image} 
                                            alt={project.imageAlt || project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <project.mainIcon className={`w-16 h-16 ${project.iconColor} transition-transform duration-500 group-hover:rotate-12`} />
                                        </div>
                                    )}
                                </div>
                                
                                {/* Card Content */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <h3 className="text-2xl font-bold mb-3 text-white">{project.title}</h3>
                                    <p className="text-gray-300 mb-6 leading-relaxed flex-grow">{project.description}</p>
                                    
                                    <div className="mb-6">
                                        <h4 className="text-gray-400 text-sm font-semibold mb-3 border-b border-gray-700 pb-1">BUILT WITH:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech) => {
                                                const TechIcon = tech.icon;
                                                return (
                                                    <span 
                                                        key={tech.name}
                                                        className={`flex items-center ${tech.color} py-1 px-3 rounded-full text-xs font-medium border border-white/10 bg-gray-700/50 transition-colors`}
                                                    >
                                                        <TechIcon className="w-3 h-3 mr-1" />
                                                        {tech.name}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="mt-auto flex space-x-4 pt-4">
                                        {project.inProgress ? (
                                            <div className="w-full flex items-center justify-center bg-yellow-500/20 text-yellow-400 py-3 px-4 rounded-lg font-semibold border border-yellow-500/30">
                                                Work in Progress
                                            </div>
                                        ) : (
                                            <>
                                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold transition-all duration-200 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-500/40">
                                                    <FaExternalLinkAlt className="mr-2" />
                                                    Live Project
                                                </a>
                                                <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center border border-white/30 text-white py-2 px-4 rounded-lg font-medium transition-all duration-200 hover:bg-white/10 hover:border-blue-400">
                                                    <FaGithub className="mr-2 text-lg" />
                                                    Code
                                                </a>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};