"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import testimonialsData from "@/app/Entities/Testimonial.json";
import { Star, Quote } from "lucide-react";

interface Testimonial {
    id: string | number;
    rating?: number;
    testimonial: string;
    client_name: string;
    position?: string;
    company?: string;
}

export default function TestimonialsSection() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadTestimonials();
    }, []);

    const loadTestimonials = () => {
        try {
            // JSON imports are synchronous — assign directly and guard the shape
            setTestimonials(Array.isArray(testimonialsData) ? testimonialsData : []);
        } catch (error) {
            console.error("Error loading testimonials:", error);
            setTestimonials([]);
        } finally {
            setIsLoading(false);
        }
    };

    const renderStars = (rating: number = 5) => {
        const validRating = Math.max(0, Math.min(5, Math.floor(rating)));
        return Array.from({ length: 5 }, (_, i) => (
            <Star
                key={i}
                className={`w-5 h-5 ${i < validRating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
            />
        ));
    };

    if (isLoading) {
        return (
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 text-center">
                    <div className="animate-pulse">Loading testimonials...</div>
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
                        Client Testimonials
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto mb-8"></div>
                    <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                        What clients and colleagues say about working with me
                    </p>
                </motion.div>

                {testimonials.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-white rounded-xl shadow-lg p-6 relative hover:shadow-2xl transition-shadow duration-300"
                            >
                                <Quote className="w-10 h-10 text-emerald-500 opacity-20 absolute top-4 right-4" />
                                
                                <div className="mb-4">
                                    <div className="flex mb-2">
                                        {renderStars(testimonial.rating || 5)}
                                    </div>
                                    <p className="text-slate-700 italic leading-relaxed">
                                        &quot;{testimonial.testimonial}&quot;
                                    </p>
                                </div>

                                <div className="border-t pt-4">
                                    <h4 className="font-semibold text-slate-900">{testimonial.client_name}</h4>
                                    <p className="text-sm text-slate-600">{testimonial.position}</p>
                                    <p className="text-sm text-emerald-600 font-medium">{testimonial.company}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <Quote className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <p className="text-slate-600 text-lg">
                            Testimonials will be displayed here as they become available.
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
}