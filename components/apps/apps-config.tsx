"use client";

import React from "react";
import { Folder, Terminal, Mail, User, Award, Briefcase, Trophy } from "lucide-react";
import { Portfolio, Skills, Contact, Resume, AboutMe, Certifications, Internships, Events } from "./Apps";

export interface AppConfig {
    id: string;
    title: string;
    icon: React.ReactNode;
    component: React.ReactNode;
}

export const apps: AppConfig[] = [
    {
        id: "portfolio",
        title: "Portfolio",
        icon: <Folder size={32} fill="#0d8bf2" stroke="#0d8bf2" />,
        component: <Portfolio />,
    },
    {
        id: "skills",
        title: "Skills",
        icon: <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg"><Terminal size={20} className="text-white" /></div>,
        component: <Skills />,
    },
    {
        id: "about",
        title: "About Me",
        icon: <User size={32} className="text-blue-500" />,
        component: <AboutMe />,
    },
    {
        id: "contact",
        title: "Contact",
        icon: <Mail size={32} className="text-blue-400" />,
        component: <Contact />,
    },
    {
        id: "resume",
        title: "Resume",
        icon: <div className="w-full h-full bg-red-500 rounded-lg flex items-center justify-center shadow-lg"><FileText size={20} className="text-white" /></div>,
        component: <Resume />,
    },
    {
        id: "internships",
        title: "Experience",
        icon: <div className="w-full h-full bg-green-500 rounded-lg flex items-center justify-center shadow-lg"><Briefcase size={20} className="text-white" /></div>,
        component: <Internships />,
    },
    {
        id: "certs",
        title: "Certifications",
        icon: <div className="w-full h-full bg-orange-500 rounded-lg flex items-center justify-center shadow-lg"><Award size={20} className="text-white" /></div>,
        component: <Certifications />,
    },
    {
        id: "events",
        title: "Events",
        icon: <div className="w-full h-full bg-purple-500 rounded-lg flex items-center justify-center shadow-lg"><Trophy size={20} className="text-white" /></div>,
        component: <Events />,
    },
];

import { FileText } from "lucide-react";
