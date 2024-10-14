'use client'
import React, { useState, useEffect } from 'react';

type TestimonialCardProps = {
    review: string;
    name: string;
    role: string;
};

const testimonials: TestimonialCardProps[] = [
    {
        review: "As a Freelance React Developer, I've worked with many platforms, but MindMosaic stands out. Their interface is intuitive, and the site is incredibly fast. It's made managing my portfolio a breeze.",
        name: "Mr. Parveen Verma",
        role: "Freelance React Developer"
    },
    {
        review: "MindMosaic has transformed our marketing strategy. The tools they provide are perfect for tracking campaigns and optimizing our outreach. It's a must-have for any Digital Marketer.",
        name: "Sonali Thakkar",
        role: "Digital Marketer"
    },
    {
        review: "MindMosaic's focus on design and user experience has been a game-changer for my projects. Their attention to detail and easy-to-use templates have saved me countless hours.",
        name: "Jia",
        role: "UI/UX Designer"
    },
    {
        review: "As a content creator, I'm always looking for ways to streamline my workflow. MindMosaic's platform has been a revelation. It's intuitive, powerful, and has significantly boosted my productivity.",
        name: "Alex Johnson",
        role: "Content Creator"
    },
    {
        review: "MindMosaic's data analytics tools have given us invaluable insights into our customer behavior. It's helped us make informed decisions and stay ahead of the competition.",
        name: "Sarah Lee",
        role: "Data Analyst"
    }
];

const Testimonial: React.FC = () => {
    const [index, setIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
                setIsAnimating(false);
            }, 500); // Half of the transition duration
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-12 bg-gray-50 sm:py-16 overflow-hidden">
            <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="flex flex-col items-center">
                    <div className="flex justify-center items-center">
                        <h3 className="text-xs sm:text-sm md:text-base lg:text-sm xl:text-sm text-white inline-block bg-black py-2 px-4 rounded-full">
                            Testimonials
                        </h3>
                    </div>
                    <div className="text-center">
                        <p className="text-lg mt-4 font-medium text-gray-600 font-pj">See what people have said about how good MindMosaic is</p>
                        <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl xl:text-5xl font-pj">Our happy clients say about us</h2>
                    </div>

                    <div className="relative mt-10 md:mt-24 md:order-2 w-full max-w-3xl">
                        <div className="absolute -inset-x-1 inset-y-16 md:-inset-x-2 md:-inset-y-6">
                            <div className="w-full h-full max-w-5xl mx-auto rounded-3xl opacity-30 blur-lg filter" style={{ background: 'linear-gradient(90deg, #44ff9a -0.55%, #44b0ff 22.86%, #8b44ff 48.36%, #ff6644 73.33%, #ebff70 99.34%)' }}></div>
                        </div>

                        <div className="relative">
                            <div className={`transition-opacity duration-1000 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                                <TestimonialCard {...testimonials[index]} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({ review, name, role }) => {
    return (
        <div className="flex flex-col overflow-hidden shadow-xl">
            <div className="flex flex-col justify-between flex-1 p-6 bg-white lg:py-8 lg:px-7">
                <div className="flex-1">
                    <div className="flex items-center">
                        {Array(5).fill(0).map((_, index) => (
                            <svg key={index} className="w-5 h-5 text-[#FDB241]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path
                                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                                />
                            </svg>
                        ))}
                    </div>
                    <blockquote className="flex-1 mt-8">
                        <p className="text-lg leading-relaxed text-gray-900 font-pj">{review}</p>
                    </blockquote>
                </div>
                <div className="flex items-center mt-8">
                    <div className="flex flex-col">
                        <p className="text-base font-bold text-gray-900 font-pj">{name}</p>
                        <p className="mt-0.5 text-sm font-pj text-gray-600">{role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;