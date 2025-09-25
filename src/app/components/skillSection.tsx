"use client";
import React from "react";
import { motion } from "framer-motion";
import { 
    Target, Users2, TrendingUp, Search, BarChart3, Share2, 
    Linkedin, Zap, MessageSquare, FileText, Settings, Monitor 
} from "lucide-react";

export default function SkillsSection() {
    const skillCategories = [
        {
            title: "Project Management",
            icon: Target,
            color: "from-blue-500 to-blue-600",
            skills: [
                "Campaign planning & execution",
                "Resource allocation & team coordination", 
                "Workflow optimization & reporting",
                "Stakeholder management"
            ]
        },
        {
            title: "Digital Marketing",
            icon: TrendingUp,
            color: "from-emerald-500 to-emerald-600",
            skills: [
                "SEO & content strategy",
                "Performance marketing (ads, funnels, analytics)",
                "Social media management & engagement",
                "Growth marketing (experiments, A/B testing, lead generation)"
            ]
        },
        {
            title: "Client Relations",
            icon: Users2,
            color: "from-purple-500 to-purple-600",
            skills: [
                "Stakeholder management",
                "Proposal & pitch development",
                "Internal communication & alignment",
                "Relationship building & retention"
            ]
        }
    ];

    const digitalTools = [
        { name: "Google Analytics", icon: BarChart3 },
        { name: "Search Console", icon: Search },
        { name: "Meta Ads Manager", icon: Share2 },
        { name: "LinkedIn Marketing", icon: Linkedin },
        { name: "HubSpot", icon: Zap },
        { name: "Klaviyo", icon: MessageSquare },
        { name: "SEMrush", icon: Monitor },
        { name: "Shopify", icon: Settings }
    ];

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                        Skills & Expertise
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                        A comprehensive skill set combining strategic thinking, technical proficiency, 
                        and relationship management to deliver exceptional marketing results.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-slate-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
                        >
                            <div className="flex items-center mb-6">
                                <div className={`w-14 h-14 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center mr-4`}>
                                    <category.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900">{category.title}</h3>
                            </div>
                            
                            <ul className="space-y-3">
                                {category.skills.map((skill, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                                        <span className="text-slate-700">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="bg-slate-900 rounded-2xl p-8 text-white"
                >
                    <div className="text-center mb-8">
                        <h3 className="text-3xl font-bold mb-4">Technical Tools & Platforms</h3>
                        <p className="text-slate-300 max-w-2xl mx-auto">
                            Proficient in industry-leading tools and platforms to execute, 
                            monitor, and optimize marketing campaigns across all channels.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {digitalTools.map((tool, index) => (
                            <motion.div
                                key={tool.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ scale: 1.05 }}
                                className="bg-slate-800 rounded-lg p-4 text-center hover:bg-slate-700 transition-colors duration-300"
                            >
                                <tool.icon className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                                <div className="text-sm font-medium">{tool.name}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}