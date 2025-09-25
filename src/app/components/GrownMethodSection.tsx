
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Eye, Users, Zap, RefreshCw, DollarSign, Share, TrendingUp } from "lucide-react";

export default function GrowthMethodologySection() {
    const funnelStages = [
        {
            stage: "Awareness",
            icon: Eye,
            color: "from-blue-500 to-blue-600",
            description: "Brand visibility through targeted content and strategic positioning",
            tactics: ["SEO optimization", "Content marketing", "Social media presence"]
        },
        {
            stage: "Acquisition",
            icon: Users,
            color: "from-emerald-500 to-emerald-600",
            description: "Converting prospects into leads through compelling value propositions",
            tactics: ["Landing page optimization", "Lead magnets", "Paid advertising"]
        },
        {
            stage: "Activation",
            icon: Zap,
            color: "from-yellow-500 to-yellow-600",
            description: "Engaging new users and delivering immediate value",
            tactics: ["Onboarding sequences", "Email nurturing", "Product demos"]
        },
        {
            stage: "Retention",
            icon: RefreshCw,
            color: "from-purple-500 to-purple-600",
            description: "Building lasting relationships and maximizing customer lifetime value",
            tactics: ["Customer success programs", "Regular communication", "Value-add content"]
        },
        {
            stage: "Revenue",
            icon: DollarSign,
            color: "from-green-500 to-green-600",
            description: "Optimizing monetization and increasing average order value",
            tactics: ["Upselling strategies", "Pricing optimization", "Conversion rate optimization"]
        },
        {
            stage: "Referral",
            icon: Share,
            color: "from-pink-500 to-pink-600",
            description: "Turning satisfied customers into brand advocates",
            tactics: ["Referral programs", "Testimonials", "Case studies"]
        }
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
                        Growth Marketing Methodology
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                        My systematic approach to growth marketing follows the AAARRR framework, 
                        ensuring every stage of the customer journey is optimized for maximum impact.
                    </p>
                </motion.div>

                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                        {funnelStages.map((stage, index) => (
                            <motion.div
                                key={stage.stage}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-emerald-500 hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="flex items-center mb-4">
                                    <div className={`w-12 h-12 bg-gradient-to-r ${stage.color} rounded-full flex items-center justify-center mr-4`}>
                                        <stage.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900">{stage.stage}</h3>
                                        <div className="text-sm text-slate-500">Stage {index + 1}</div>
                                    </div>
                                </div>
                                
                                <p className="text-slate-600 mb-4">{stage.description}</p>
                                
                                <div>
                                    <h4 className="font-semibold text-slate-700 mb-2">Key Tactics:</h4>
                                    <ul className="space-y-1">
                                        {stage.tactics.map((tactic, idx) => (
                                            <li key={idx} className="text-sm text-slate-600 flex items-start">
                                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                                                {tactic}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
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
                            <h3 className="text-3xl font-bold mb-4">My Growth Philosophy</h3>
                            <p className="text-slate-300 text-lg">
                                &quot;Growth is not about quick wins—it&apos;s about building sustainable systems 
                                that deliver consistent, measurable results over time.&quot;
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Eye className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">Data-Driven Decisions</h4>
                                <p className="text-slate-300">
                                    Every strategy is backed by comprehensive data analysis and testing.
                                </p>
                            </div>
                            
                            <div className="text-center">
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Zap className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">Continuous Optimization</h4>
                                <p className="text-slate-300">
                                    Regular testing and refinement to maximize performance and ROI.
                                </p>
                            </div>
                            
                            <div className="text-center">
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <TrendingUp className="w-8 h-8" />
                                </div>
                                <h4 className="text-xl font-semibold mb-2">Scalable Growth</h4>
                                <p className="text-slate-300">
                                    Building systems and processes that scale with business growth.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
