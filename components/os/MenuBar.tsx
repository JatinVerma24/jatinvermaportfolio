"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Wifi, Battery, Folder, Mail, FileText, Moon, Sun } from "lucide-react";
import { FaApple, FaWindows } from "react-icons/fa";
import { useOS } from "@/context/OSContext";
import { Portfolio, Contact, Resume } from "@/components/apps/Apps";

const MenuBar = () => {
    const [time, setTime] = useState(new Date());
    const { openWindow, theme, toggleTheme } = useOS();

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const menuItems = [
        { label: "Projects", action: () => openWindow("portfolio", "Portfolio", <Portfolio />, <Folder size={24} className="text-blue-500" />) },
        { label: "Contact", action: () => openWindow("contact", "Contact", <Contact />, <Mail size={24} className="text-blue-400" />) },
        { label: "Resume", action: () => openWindow("resume", "Resume", <Resume />, <FileText size={24} className="text-red-500" />) },
    ];

    return (
        <div className="h-8 w-full bg-[#2b0e66]/90 dark:bg-[#1a0b3b]/90 backdrop-blur-md text-white flex items-center justify-between px-4 text-sm z-50 fixed top-0 select-none border-b border-white/10 transition-colors duration-500">
            <div className="flex items-center gap-4">
                {theme === 'dark' ? <FaWindows size={18} className="text-blue-400" /> : <FaApple size={18} className="text-white" />}
                <span className="font-bold">{theme === 'dark' ? "Windows 11" : "Jatin Verma Portfolio"}</span>

                <div className="flex items-center gap-1 ml-2">
                    {menuItems.map((item) => (
                        <span
                            key={item.label}
                            onClick={item.action}
                            className="hidden sm:inline opacity-90 hover:bg-white/20 px-3 py-1 rounded transition-colors cursor-pointer font-medium"
                        >
                            {item.label}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button onClick={toggleTheme} className="hover:bg-white/20 p-1 rounded transition-colors" title="Toggle Theme">
                    {theme === 'dark' ? <Sun size={18} className="opacity-90" /> : <Moon size={18} className="opacity-90" />}
                </button>
                <Battery size={20} className="opacity-90" />
                <Wifi size={18} className="opacity-90" />
                <span>{format(time, "EEE d MMM h:mm aa")}</span>
            </div>
        </div>
    );
};

export default MenuBar;
