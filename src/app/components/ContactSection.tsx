"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Calendar, MessageSquare } from "lucide-react";
import Button from '@mui/material/Button';

export default function ContactSection() {
    return (
        <section id="contact" className="py-24 bg-slate-900 text-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                        Let&apos;s Work Together
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-300 max-w-3xl mx-auto">
                        Ready to accelerate your growth? Let&apos;s discuss how my multi-industry expertise 
                        and data-driven approach can help transform your marketing results.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-slate-800 rounded-2xl p-8 mb-12"
                    >
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold mb-4">Why Work With Me?</h3>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-6 text-center">
                            <div>
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold">5+</span>
                                </div>
                                <h4 className="text-lg font-semibold mb-2">Years of Experience</h4>
                                <p className="text-slate-300">
                                    Proven track record across multiple industries and client types.
                                </p>
                            </div>
                            
                            <div>
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold">7+</span>
                                </div>
                                <h4 className="text-lg font-semibold mb-2">Industries Served</h4>
                                <p className="text-slate-300">
                                    Versatile expertise from pharma to fashion, B2B to e-commerce.
                                </p>
                            </div>
                            
                            <div>
                                <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl font-bold">100%</span>
                                </div>
                                <h4 className="text-lg font-semibold mb-2">Client-Focused</h4>
                                <p className="text-slate-300">
                                    Dedicated to your success with transparent communication.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <h3 className="text-2xl font-bold mb-8">Get In Touch</h3>
                        
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            <a
                                href="mailto:kajal.bhagat@email.com"
                                className="bg-slate-800 hover:bg-slate-700 rounded-xl p-6 transition-colors duration-300 block"
                            >
                                <Mail className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                                <h4 className="font-semibold mb-1">Email</h4>
                                <p className="text-sm text-slate-400">Send a message</p>
                            </a>

                            <a
                                href="https://linkedin.com/in/kajal-bhagat"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-slate-800 hover:bg-slate-700 rounded-xl p-6 transition-colors duration-300 block"
                            >
                                <Linkedin className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                                <h4 className="font-semibold mb-1">LinkedIn</h4>
                                <p className="text-sm text-slate-400">Connect with me</p>
                            </a>

                            <div className="bg-slate-800 rounded-xl p-6">
                                <Calendar className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                                <h4 className="font-semibold mb-1">Schedule</h4>
                                <p className="text-sm text-slate-400">Book a call</p>
                            </div>

                            <div className="bg-slate-800 rounded-xl p-6">
                                <MessageSquare className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                                <h4 className="font-semibold mb-1">Consultation</h4>
                                <p className="text-sm text-slate-400">Free strategy chat</p>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-emerald-600 to-blue-600 rounded-xl p-8">
                            <h3 className="text-2xl font-bold mb-4">Ready to Accelerate Your Growth?</h3>
                            <p className="text-lg mb-6">
                                Let&apos;s discuss how my expertise can help transform your marketing results.
                            </p>
                            <Button
                                size="large"
                                className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-3 rounded-full font-semibold"
                            >
                                Start the Conversation
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}