"use client";
import React from "react";
import { motion } from "framer-motion";
import { Building2, Shield, Shirt, ShoppingCart, Camera, Apple, Briefcase } from "lucide-react";

export default function IndustriesSection() {
    const industries = [
        {
            name: "Pharma",
            icon: Building2,
            clients: ["SmaBio Labs"],
            color: "from-blue-500 to-blue-600",
            services: "SEO, LinkedIn Marketing, ABM Strategy"
        },
        {
            name: "Insurance",
            icon: Shield,
            clients: ["Policy Planner"],
            color: "from-emerald-500 to-emerald-600",
            services: "Lead Generation, Content Strategy"
        },
        {
            name: "Fashion",
            icon: Shirt,
            clients: ["Be Athletica", "Wearhouse"],
            color: "from-purple-500 to-purple-600",
            services: "Social Media, Performance Marketing"
        },
        {
            name: "E-Commerce",
            icon: ShoppingCart,
            clients: ["Tonic Alchemy", "Snughug"],
            color: "from-pink-500 to-pink-600",
            services: "Paid Ads, Conversion Optimization"
        },
        {
            name: "Imaging Services",
            icon: Camera,
            clients: ["DEI"],
            color: "from-indigo-500 to-indigo-600",
            services: "Brand Positioning, Digital Presence"
        },
        {
            name: "Food & Nutrition",
            icon: Apple,
            clients: ["Nourishing Bubs", "Nourishing Nippers"],
            color: "from-orange-500 to-orange-600",
            services: "Content Marketing, Community Building"
        },
        {
            name: "B2B Services",
            icon: Briefcase,
            clients: ["UnboundB2B"],
            color: "from-slate-500 to-slate-600",
            services: "ABM, LinkedIn Strategy, Lead Nurturing"
        }
    ];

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
                        Industries & Clients
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                        Versatile marketing expertise across diverse industries, 
                        delivering tailored strategies that drive results for every sector.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {industries.map((industry, index) => (
                        <motion.div
                            key={industry.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -8, transition: { duration: 0.2 } }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300"
                        >
                            <div className={`h-2 bg-gradient-to-r ${industry.color}`} />
                            <div className="p-6">
                                <div className="flex items-center mb-4">
                                    <div className={`w-12 h-12 bg-gradient-to-r ${industry.color} rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <industry.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-900">{industry.name}</h3>
                                </div>
                                
                                <div className="space-y-3">
                                    <div>
                                        <h4 className="font-medium text-slate-700 mb-1">Clients:</h4>
                                        <div className="space-y-1">
                                            {industry.clients.map((client, idx) => (
                                                <div key={idx} className="text-sm text-slate-600 bg-slate-50 px-3 py-1 rounded-full inline-block mr-2 mb-1">
                                                    {client}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="font-medium text-slate-700 mb-1">Services:</h4>
                                        <p className="text-sm text-slate-600">{industry.services}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold text-slate-900 mb-4">
                            Cross-Industry Expertise
                        </h3>
                        <p className="text-lg text-slate-600 mb-6">
                            My diverse industry experience allows me to bring fresh perspectives and 
                            proven strategies from one sector to another, creating innovative solutions 
                            that drive competitive advantage.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-emerald-600">7+</div>
                                <div className="text-slate-600">Industries</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-emerald-600">15+</div>
                                <div className="text-slate-600">Clients</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-emerald-600">100+</div>
                                <div className="text-slate-600">Campaigns</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}