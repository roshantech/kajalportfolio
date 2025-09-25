"use client";
import React from "react";
import { motion } from "framer-motion";
import { ChevronDown, Award, Users, TrendingUp } from "lucide-react";
import Button from '@mui/material/Button';
import Avatar from "@mui/material/Avatar";

export default function HeroSection() {
    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(34,197,94,0.3),rgba(59,130,246,0.1),transparent_50%)]" />
            </div>

            <div className="relative z-10 container mx-auto px-6 h-screen flex items-center">
                <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <div className="space-y-4">
                            <motion.h1 
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-5xl lg:text-7xl font-bold leading-tight"
                            >
                                Kajal
                                <span className="block text-emerald-400">Bhagat</span>
                            </motion.h1>
                            <motion.p 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="text-xl lg:text-2xl text-slate-300 font-light"
                            >
                                Growth Marketing Strategist
                            </motion.p>
                        </div>

                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-lg text-slate-200 leading-relaxed max-w-lg"
                        >
                            Transforming brands across industries through data-driven marketing strategies, 
                            client-focused project management, and growth-oriented campaigns.
                        </motion.p>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button 
                                onClick={scrollToAbout}
                                size="large" 
                                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-full font-medium"
                            >
                                Explore My Work
                            </Button>
                            <Button 
                                variant="outlined"
                                size="large"
                                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-3 rounded-full font-medium"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Get In Touch
                            </Button>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1.0 }}
                            className="flex gap-8 pt-8"
                        >
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 bg-emerald-600/20 rounded-full mb-2">
                                    <Award className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div className="text-2xl font-bold">5+</div>
                                <div className="text-sm text-slate-400">Years Experience</div>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 bg-emerald-600/20 rounded-full mb-2">
                                    <Users className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div className="text-2xl font-bold">8+</div>
                                <div className="text-sm text-slate-400">Industries</div>
                            </div>
                            <div className="text-center">
                                <div className="flex items-center justify-center w-12 h-12 bg-emerald-600/20 rounded-full mb-2">
                                    <TrendingUp className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div className="text-2xl font-bold">100+</div>
                                <div className="text-sm text-slate-400">Campaigns</div>
                            </div>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="lg:flex justify-center items-center hidden"
                    >
                        <div className="w-96 h-96 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-full animate-pulse opacity-20" />
                            <div className="absolute inset-4 bg-gradient-to-r from-emerald-500 to-blue-600 rounded-full opacity-40" />
                            <div className="absolute inset-8 bg-slate-800 rounded-full flex items-center justify-center">
                                <Avatar alt="Remy Sharp" src="/kajal.jpg" sx={{ width: 320, height: 320 }} />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
                onClick={scrollToAbout}
            >
                <ChevronDown className="w-8 h-8 text-emerald-400" />
            </motion.div>
        </section>
    );
}