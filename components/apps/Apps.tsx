"use client";

import React from "react";
import { Mail, Linkedin, Github, Folder, Terminal, User, FileText, Download, Code2, Award, Briefcase, Trophy, ExternalLink, GraduationCap, ChevronRight, Globe, Server } from "lucide-react";
import { motion } from "framer-motion";
import { useOS } from "@/context/OSContext";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { Meteors } from "@/components/ui/meteors";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { MagicButton } from "@/components/ui/magic-button";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { FlipWords } from "@/components/ui/flip-words";
// --- Components for Each App ---
export const AboutMe = () => {
    return (
        <div className="p-8 text-white max-w-4xl mx-auto relative overflow-y-auto h-full rounded-2xl custom-scrollbar">
            <Meteors number={25} />
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8 backdrop-blur-md bg-white/5 p-8 rounded-2xl border border-white/10 shadow-2xl relative z-10 hover:border-blue-500/30 transition-all duration-500">
                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500/30 flex-shrink-0 shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                    <img src="/profile.jpg" alt="Jatin Verma" className="w-full h-full object-cover object-[center_40%]" />
                </motion.div>
                <div>
                    <div className="mb-2">
                        <TextGenerateEffect words="Jatin Verma" className="!text-4xl md:!text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500" />
                    </div>
                    <div className="text-xl font-medium mb-4 flex flex-col sm:flex-row items-start sm:items-center gap-2">
                        <span className="text-gray-300 whitespace-nowrap">I am a</span>
                        <FlipWords words={["Full-Stack Developer", "Public Speaker", "Open Source Contributor", "Problem Solver"]} className="!text-blue-400 font-bold" />
                    </div>
                    <p className="text-gray-300 leading-relaxed text-lg">
                        Currently Pursuing B.Tech CSE at LPU. I thrive on building scalable web applications and mastering the art of clear communication. Beyond code, I love public speaking — turning complex tech ideas into compelling stories for any audience.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <GraduationCap className="text-blue-400" /> Education
                    </h3>
                    <div className="space-y-4">
                        <div className="border-l-2 border-blue-500/30 pl-4 py-1">
                            <h4 className="text-blue-400 font-bold">Lovely Professional University</h4>
                            <p className="text-gray-300 text-sm">Bachelor of Technology</p>
                            <p className="text-gray-400 text-xs italic">Computer Science and Engineering; CGPA: 6.4</p>
                            <div className="flex justify-between mt-1 text-[10px] text-gray-500 font-medium">
                                <span>Phagwara, Punjab</span>
                                <span>Aug' 2023 – Present</span>
                            </div>
                        </div>
                        <div className="border-l-2 border-purple-500/30 pl-4 py-1">
                            <h4 className="text-purple-400 font-bold">BSF SR.SEC SCHOOL</h4>
                            <p className="text-gray-300 text-sm">Intermediate (PCM)</p>
                            <p className="text-gray-400 text-xs italic">Percentage: 70%</p>
                            <div className="flex justify-between mt-1 text-[10px] text-gray-500 font-medium">
                                <span>Jalandhar, punjab</span>
                                <span>March 2020 – May 2022</span>
                            </div>
                        </div>
                        <div className="border-l-2 border-green-500/30 pl-4 py-1">
                            <h4 className="text-green-400 font-bold">Sd model school</h4>
                            <p className="text-gray-300 text-sm">Matriculation</p>
                            <p className="text-gray-400 text-xs italic">Percentage: 84%</p>
                            <div className="flex justify-between mt-1 text-[10px] text-gray-500 font-medium">
                                <span>Jalandhar, punjab</span>
                                <span>March 2007 – May 2020</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                        <Briefcase className="text-purple-400" /> Skills & Interests
                    </h3>
                    <p className="text-gray-300">Technical Communication & Public Speaking</p>
                    <p className="text-purple-400/80 text-sm">MERN Stack | Networking | Leadership</p>
                </div>
            </div>
            <audio src="/welcome.mp3" autoPlay />
        </div>
    );
};

export const Skills = () => {
    const skillGroups = [
        {
            title: "Frontend Development",
            icon: <Code2 className="text-blue-400" />,
            skills: [
                { name: "React / Next.js", level: 90, color: "bg-blue-500" },
                { name: "Tailwind CSS", level: 85, color: "bg-cyan-400" },
                { name: "TypeScript", level: 80, color: "bg-blue-600" },
                { name: "Framer Motion", level: 75, color: "bg-purple-500" }
            ]
        },
        {
            title: "Backend Architecture",
            icon: <Terminal className="text-green-400" />,
            skills: [
                { name: "Node.js / Express", level: 85, color: "bg-green-500" },
                { name: "MongoDB", level: 80, color: "bg-emerald-600" },
                { name: "PostgreSQL", level: 70, color: "bg-blue-400" },
                { name: "REST APIs", level: 90, color: "bg-teal-500" }
            ]
        },
        {
            title: "Core Languages",
            icon: <User className="text-yellow-400" />,
            skills: [
                { name: "JavaScript", level: 95, color: "bg-yellow-400" },
                { name: "Python", level: 80, color: "bg-blue-500" },
                { name: "C++", level: 75, color: "bg-blue-700" },
                { name: "SQL", level: 85, color: "bg-orange-500" }
            ]
        },
        {
            title: "DevOps & Tools",
            icon: <Folder className="text-red-400" />,
            skills: [
                { name: "Git / GitHub", level: 90, color: "bg-orange-600" },
                { name: "Docker", level: 65, color: "bg-blue-500" },
                { name: "AWS Basics", level: 60, color: "bg-yellow-600" },
                { name: "Vercel / Render", level: 85, color: "bg-black border border-white/20" }
            ]
        }
    ];

    return (
        <div className="p-8 text-white h-full overflow-y-auto custom-scrollbar bg-gradient-to-br from-[#121212] to-[#1a1a2e]">
            <div className="text-center mb-10">
                <h2 className="text-4xl font-black tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-green-400">
                    Tech Proficiency
                </h2>
                <p className="text-gray-400 text-sm tracking-widest uppercase">My technical DNA mapped out</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 max-w-5xl mx-auto">
                {skillGroups.map((group, idx) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        key={idx}
                        className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-2xl hover:border-white/20 transition-all group"
                    >
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                            <div className="p-3 bg-white/5 rounded-xl border border-white/10 shadow-inner">
                                {group.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-200">{group.title}</h3>
                        </div>

                        <div className="space-y-5">
                            {group.skills.map((skill, sIdx) => (
                                <div key={sIdx} className="space-y-1">
                                    <div className="flex justify-between items-center text-sm font-medium">
                                        <span className="text-gray-300">{skill.name}</span>
                                        <span className="text-gray-500 font-mono text-xs">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden shadow-inner flex">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1, delay: 0.2 + (sIdx * 0.1), type: "spring", bounce: 0.4 }}
                                            className={`h-full ${skill.color} rounded-full`}
                                            style={{ boxShadow: "inset 0 2px 4px rgba(255,255,255,0.3)" }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export const Portfolio = () => {
    const projects = [
        {
            title: "JV Result Checker",
            desc: "LPU Result Checker Platform with advanced analytics.",
            tech: ["Next.js", "Tailwind", "API Integration"],
            link: "https://jvresultchecker.vercel.app/",
            github: "https://github.com/JatinVerma24/JVRESULTCHECKER-",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Grade Master",
            desc: "Automatic Assignment Grader using AI patterns.",
            tech: ["React", "Node.js", "MongoDB"],
            link: "https://grader.satwaraa.dev/",
            github: "https://github.com/JatinVerma24/AUTOMATIC-ASSIGNMENT-GRADER",
            image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <div className="p-8 text-white h-full overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold mb-8 text-center">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8">
                {projects.map((project, idx) => (
                    <BackgroundGradient key={idx} containerClassName="h-full flex flex-col" className="group bg-gray-900 rounded-[22px] overflow-hidden border border-white/10 transition-all flex flex-col h-full bg-slate-900">
                        <div className="h-48 overflow-hidden relative rounded-t-[22px]">
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.desc}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t, ti) => (
                                    <span key={ti} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-blue-500/10 text-blue-400 rounded">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="mt-auto flex gap-4">
                                <a href={project.link} target="_blank" className="flex-1">
                                    <MagicButton title="Demo" otherClasses="w-full text-xs" />
                                </a>
                                <a href={project.github} target="_blank" className="flex-1">
                                    <MagicButton title="GitHub" otherClasses="w-full text-xs bg-slate-900" />
                                </a>
                            </div>
                        </div>
                    </BackgroundGradient>
                ))}
            </div>
        </div>
    );
};

export const Certifications = () => {
    const certs = [
        {
            title: "Java Programming",
            description: "Lovely Professional University & iamneo",
            link: "https://www.linkedin.com/posts/jatinverma24_javaprogramming-softwaredevelopment-careergrowth-activity-7335534925690847232-q9r6",
            children: (
                <div className="flex flex-col h-full relative z-10">
                    <div className="p-3 bg-blue-500/10 rounded-xl w-fit mb-4 border border-blue-500/20">
                        <Code2 className="text-blue-400" size={24} />
                    </div>
                    <h4 className="text-zinc-100 font-bold tracking-wide text-lg mb-2">Java Programming</h4>
                    <p className="text-zinc-400 text-sm flex-grow">72-hour comprehensive online course by Lovely Professional University & iamneo.</p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center text-xs text-blue-400 font-semibold gap-2 group-hover:text-blue-300 transition-colors">
                        <ExternalLink size={14} /> View Credential
                    </div>
                </div>
            )
        },
        {
            title: "Digital Systems: From Logic Gates to Processors",
            description: "Universitat Autònoma de Barcelona",
            link: "https://www.linkedin.com/posts/jatinverma24_completion-certificate-for-digital-systems-activity-7247670123807793154-JvMb",
            children: (
                <div className="flex flex-col h-full relative z-10">
                    <div className="p-3 bg-purple-500/10 rounded-xl w-fit mb-4 border border-purple-500/20">
                        <Server className="text-purple-400" size={24} />
                    </div>
                    <h4 className="text-zinc-100 font-bold tracking-wide text-lg mb-2">Digital Systems</h4>
                    <p className="text-zinc-400 text-sm flex-grow">From Logic Gates to Processors. Authorized by Universitat Autònoma de Barcelona on Coursera.</p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center text-xs text-purple-400 font-semibold gap-2 group-hover:text-purple-300 transition-colors">
                        <ExternalLink size={14} /> View Credential
                    </div>
                </div>
            )
        },
        {
            title: "Bits and Bytes of Computer Networking",
            description: "Google",
            link: "https://www.linkedin.com/posts/jatinverma24_certification-networking-googlecertification-activity-7238446187161206786-530Y",
            children: (
                <div className="flex flex-col h-full relative z-10">
                    <div className="p-3 bg-green-500/10 rounded-xl w-fit mb-4 border border-green-500/20">
                        <Globe className="text-green-400" size={24} />
                    </div>
                    <h4 className="text-zinc-100 font-bold tracking-wide text-lg mb-2">Computer Networking</h4>
                    <p className="text-zinc-400 text-sm flex-grow">The Bits and Bytes of Computer Networking certification authorized by Google.</p>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center text-xs text-green-400 font-semibold gap-2 group-hover:text-green-300 transition-colors">
                        <ExternalLink size={14} /> View Credential
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="p-8 text-white h-full overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Award className="text-yellow-400" /> Certifications
            </h2>
            <HoverEffect items={certs} />
        </div>
    );
};

export const Internships = () => {
    const roles = [
        {
            company: "Eventeye",
            role: "Marketing Intern",
            period: "Jan 2025 - Present",
            responsibilities: [
                "Contribute to brand promotion, digital marketing strategies, and campaign execution.",
                "Handle content creation, social media management, and market research to enhance audience engagement.",
                "Collaborate with the team to drive event visibility, optimize marketing performance, and develop innovative approaches."
            ],
            offerLetter: ""
        }
    ];

    return (
        <div className="p-8 text-white h-full overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Briefcase className="text-blue-400" /> Professional Experience
            </h2>
            <div className="space-y-8 pb-8">
                {roles.map((job, idx) => (
                    <div key={idx} className="relative pl-8 border-l-2 border-blue-500/30">
                        <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-blue-500"></div>
                        <h3 className="text-xl font-bold">{job.role}</h3>
                        <p className="text-blue-400 font-medium">{job.company}</p>
                        <p className="text-sm text-gray-500 mb-4">{job.period}</p>
                        <ul className="space-y-2 mb-4">
                            {job.responsibilities.map((res, ridx) => (
                                <li key={ridx} className="flex gap-2 text-gray-300 text-sm italic">
                                    <ChevronRight size={16} className="text-blue-500 flex-shrink-0" />
                                    {res}
                                </li>
                            ))}
                        </ul>
                        {job.offerLetter && (
                            <a
                                href={job.offerLetter}
                                target="_blank"
                                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-all rounded-lg text-sm font-bold border border-blue-500/30 hover:border-blue-500"
                            >
                                <FileText size={16} />
                                View Offer Letter
                            </a>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export const Events = () => {
    const events = [
        { title: "Smart India Hackathon", prize: "Winner", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800" },
        { title: "LPU Code-a-Thon", prize: "Runner Up", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800" }
    ];

    return (
        <div className="p-8 text-white h-full overflow-y-auto custom-scrollbar">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                <Trophy className="text-yellow-500" /> Competitive Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8">
                {events.map((ev, idx) => (
                    <div key={idx} className="relative h-64 rounded-2xl overflow-hidden group border border-white/10 shadow-2xl">
                        <img src={ev.img} alt={ev.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <span className="px-3 py-1 bg-yellow-500 text-black text-xs font-bold rounded-full mb-2 inline-block">
                                {ev.prize}
                            </span>
                            <h3 className="text-xl font-bold">{ev.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


export const Contact = () => {
    return (
        <div className="p-8 text-center text-white h-full flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-2xl animate-bounce-slow">
                JV
            </div>
            <h2 className="text-4xl font-bold mb-2">Get In Touch</h2>
            <p className="mb-8 text-gray-400 max-w-md">
                Interested in working together or just want to say hi? My inbox is always open.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
                <a href="mailto:jv24buisness@gmail.com" className="w-full">
                    <MagicButton title="Email Me" icon={<Mail size={18} className="text-blue-400" />} position="left" otherClasses="w-full justify-start pl-6 bg-slate-900 hover:bg-slate-800" />
                </a>
                <a href="https://www.linkedin.com/in/jatinverma24/" target="_blank" className="w-full">
                    <MagicButton title="LinkedIn" icon={<Linkedin size={18} className="text-blue-400" />} position="left" otherClasses="w-full justify-start pl-6 bg-[#0077b5]/10 hover:bg-[#0077b5]/30 border-[#0077b5]/50 border" />
                </a>
                <a href="https://github.com/JatinVerma24" target="_blank" className="w-full">
                    <MagicButton title="GitHub" icon={<Github size={18} className="text-gray-300"/>} position="left" otherClasses="w-full justify-start pl-6 bg-gray-800 hover:bg-gray-700" />
                </a>
                <div className="w-full">
                    <MagicButton title="Located: Punjab, India" otherClasses="w-full justify-center bg-white/5 opacity-80 backdrop-blur-xl pointer-events-none" />
                </div>
            </div>
        </div>
    );
};

export const Resume = () => {
    return (
        <div className="h-full w-full relative bg-[#121212]">
            <iframe
                src="https://drive.google.com/file/d/1y3EX_KTVSKSwXcqCK4_2fFlISvW-IfdM/preview"
                className="w-full h-full border-none shadow-inner"
                title="Resume"
            />
            <div className="absolute bottom-6 right-6 flex gap-4">
                 <a
                    href="https://drive.google.com/uc?export=download&id=1y3EX_KTVSKSwXcqCK4_2fFlISvW-IfdM"
                    target="_blank"
                >
                    <MagicButton title="Download PDF" icon={<Download size={20} />} position="left" otherClasses="!w-auto !px-8 h-12 bg-blue-600 hover:bg-blue-700 font-bold border-none" />
                </a>
            </div>
        </div>
    );
};

export const FinderContent = () => {
    const { openWindow } = useOS();

    const items = [
        { id: "about", label: "About Me", icon: <User size={48} className="text-purple-400" />, component: <AboutMe /> },
        { id: "skills", label: "Skills.tech", icon: <Code2 size={48} className="text-blue-400" />, component: <Skills /> },
        { id: "portfolio", label: "Projects", icon: <Folder size={48} className="text-yellow-400 fill-yellow-400/20" />, component: <Portfolio /> },
        { id: "internships", label: "Work Exp", icon: <Briefcase size={48} className="text-green-400" />, component: <Internships /> },
        { id: "certs", label: "Certs", icon: <Award size={48} className="text-orange-400" />, component: <Certifications /> },
    ];

    return (
        <div className="p-8 text-white h-full bg-[#1e1e1e] overflow-y-auto">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h2 className="text-2xl font-bold tracking-tight">Main Storage</h2>
                <div className="text-xs text-gray-500 font-mono">7 items | 1.2 TB available</div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col items-center gap-3 group cursor-pointer p-4 rounded-2xl hover:bg-white/5 transition-all active:scale-90"
                        onClick={() => openWindow(item.id, item.label, item.component, React.cloneElement(item.icon as React.ReactElement, { size: 24 } as any))}
                    >
                        <div className="w-20 h-20 flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-translate-y-1">
                            {item.icon}
                        </div>
                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
