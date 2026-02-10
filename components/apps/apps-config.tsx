"use client";

import React from "react";
import { Folder, Terminal, Mail, User, Cpu } from "lucide-react";
import { Portfolio, Skills, Contact, Resume, AboutMe } from "./Apps";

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
        icon: <User size={32} className="text-red-500 bg-white rounded-sm" />,
        component: <Resume />,
    },
];
