"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import projectData from "@/app/Entities/Project.json";
import { ChevronRight, Target, Award, TrendingUp, Clock } from "lucide-react";
import Button from '@mui/material/Button';

interface Project {
    id?: string | number;
    client_name?: string;
    industry?: string;
    role?: string;
    duration?: string;
    objective?: string;
    strategies?: string[];
    results?: string[];
    featured?: boolean;
}

export default function CaseStudiesSection() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = () => {
        try {
            // JSON imports are synchronous — assign directly and validate shape
            const data = Array.isArray(projectData) ? projectData as Project[] : [];
            setProjects(data);
            if (data.length > 0) {
                setSelectedProject(data.find((p) => p.featured) || data[0]);
            }
        } catch (error) {
            console.error("Error loading projects:", error);
            setProjects([]);
            setSelectedProject(null);
        } finally {
            setIsLoading(false);
        }
    };

    const getIndustryColor = (industry?: string) => {
        const colors: Record<string, string> = {
            "Pharma": "from-blue-500 to-blue-600",
            "Insurance": "from-emerald-500 to-emerald-600",
            "Fashion": "from-purple-500 to-purple-600",
            "E-Commerce": "from-pink-500 to-pink-600",
            "Imaging Services": "from-indigo-500 to-indigo-600",
            "Food & Nutrition": "from-orange-500 to-orange-600",
            "B2B": "from-slate-500 to-slate-600"
        };
        return industry ? (colors[industry] || "from-gray-500 to-gray-600") : "from-gray-500 to-gray-600";
    };

    if (isLoading) {
        return (
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <div className="animate-pulse">Loading case studies...</div>
                </div>
            </section>
        );
    }


    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        Case Studies & Project Highlights
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                        Real results from real projects. See how strategic marketing 
                        initiatives have driven measurable growth for diverse clients.
                    </p>
                </motion.div>

                {projects.length > 0 && (
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Project List */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Featured Projects</h3>
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    onClick={() => setSelectedProject(project)}
                                    className={`p-4 rounded-lg cursor-pointer transition-all duration-300 ${
                                        selectedProject?.id === project.id 
                                            ? 'bg-white shadow-md border-l-4 border-emerald-500' 
                                            : 'bg-white/50 hover:bg-white hover:shadow-sm'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="font-semibold text-slate-900">{project.client_name}</h4>
                                            <p className="text-sm text-slate-600">{project.industry}</p>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 transition-transform ${
                                            selectedProject?.id === project.id ? 'rotate-90 text-emerald-500' : 'text-slate-400'
                                        }`} />
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Selected Project Details */}
                        {selectedProject && (
                            <motion.div
                                key={selectedProject.id}
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5 }}
                                className="lg:col-span-2 bg-white rounded-xl shadow-lg p-8"
                            >
                                <div className="mb-6">
                                    <div className="flex items-center mb-4">
                                        <div className={`w-3 h-8 bg-gradient-to-b ${getIndustryColor(selectedProject.industry)} rounded-full mr-4`} />
                                        <div>
                                            <h3 className="text-2xl font-bold text-slate-900">{selectedProject.client_name}</h3>
                                            <p className="text-slate-600">{selectedProject.industry}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center">
                                            <Target className="w-5 h-5 text-emerald-500 mr-2" />
                                            <span className="text-sm text-slate-600">Role: {selectedProject.role}</span>
                                        </div>
                                        {selectedProject.duration && (
                                            <div className="flex items-center">
                                                <Clock className="w-5 h-5 text-emerald-500 mr-2" />
                                                <span className="text-sm text-slate-600">Duration: {selectedProject.duration}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div>
                                        <h4 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                                            <Award className="w-5 h-5 text-emerald-500 mr-2" />
                                            Objective
                                        </h4>
                                        <p className="text-slate-700">{selectedProject.objective}</p>
                                    </div>

                                    {selectedProject.strategies && selectedProject.strategies.length > 0 && (
                                        <div>
                                            <h4 className="text-lg font-semibold text-slate-900 mb-3">Strategies Implemented</h4>
                                            <ul className="space-y-2">
                                                {selectedProject.strategies.map((strategy, idx) => (
                                                    <li key={idx} className="flex items-start">
                                                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                                                        <span className="text-slate-700">{strategy}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {selectedProject.results && selectedProject.results.length > 0 && (
                                        <div>
                                            <h4 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                                                <TrendingUp className="w-5 h-5 text-emerald-500 mr-2" />
                                                Results & Outcomes
                                            </h4>
                                            <div className="bg-slate-50 rounded-lg p-4">
                                                <ul className="space-y-2">
                                                    {selectedProject.results.map((result, idx) => (
                                                        <li key={idx} className="flex items-start">
                                                            <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                                                            <span className="text-slate-700 font-medium">{result}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </div>
                )}

                {projects.length === 0 && !isLoading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <p className="text-slate-600 mb-6">Case studies will be displayed here once projects are added.</p>
                        <Button variant="outlined">Contact for Portfolio Examples</Button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}