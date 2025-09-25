"use client";
import React from "react";
import { motion } from "framer-motion";
import { Target, Lightbulb, TrendingUp } from "lucide-react";

export default function AboutSection() {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
                            About Me
                        </h2>
                        <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <p className="text-lg text-slate-600 leading-relaxed">
                                With over 5 years of experience in growth marketing, I specialize in transforming 
                                brands through strategic, data-driven campaigns that deliver measurable results. 
                                My expertise spans across multiple industries, from pharma and insurance to fashion 
                                and e-commerce.
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed">
                                I excel in client handling, project management, and building marketing strategies 
                                that not only drive growth but also create lasting relationships between brands 
                                and their audiences. My approach combines analytical thinking with creative 
                                storytelling to maximize ROI and achieve sustainable business growth.
                            </p>
                            <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-emerald-500">
                                <h3 className="font-semibold text-slate-900 mb-2">My Marketing Philosophy</h3>
                                <p className="text-slate-600 italic">
                                    &quot;I believe in combining data-driven decisions with creative storytelling 
                                    to deliver measurable growth. Every campaign should not just reach the 
                                    audience, but resonate with them and drive meaningful action.&quot;
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mr-4">
                                        <Target className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900">Client-Focused Approach</h3>
                                </div>
                                <p className="text-slate-600">
                                    Building strong relationships through transparent communication, 
                                    strategic alignment, and consistent delivery of results.
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                                        <Lightbulb className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900">Multi-Industry Expertise</h3>
                                </div>
                                <p className="text-slate-600">
                                    Adaptable strategies that work across diverse industries, 
                                    from B2B pharma to consumer fashion brands.
                                </p>
                            </div>

                            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-xl">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4">
                                        <TrendingUp className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900">Growth-Driven Results</h3>
                                </div>
                                <p className="text-slate-600">
                                    Focused on sustainable growth through optimization, 
                                    testing, and continuous improvement of marketing funnels.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}