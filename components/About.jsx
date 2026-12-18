import { assets, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'motion/react'

const skillPills = ['JavaScript', 'React', 'Next.js', 'Node.js', 'Express', 'REST APIs', 'MongoDB', 'SQL', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3', 'Git', 'GitHub', 'JWT', 'Stripe']

const About = () => {
    return (
        <motion.section
            id='about'
            className='scroll-mt-24 px-5 py-24 md:px-10 lg:px-[8%]'
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className='mx-auto max-w-6xl'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className='grid gap-6 md:grid-cols-[1fr] md:items-end justify-start'
                >
                    <div>
                        <p className='text-sm font-semibold uppercase tracking-[0.28em] text-orange-600'>A little about me</p>
                        <h2 className='mt-3 text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl'>About me</h2>
                        <p className='max-w-full text-base leading-8 text-slate-600 md:text-lg'>
                            I'm a Computer Science and Engineering student who enjoys building web applications from the interface to the database. I work mainly with React, Next.js, Node.js, Express and MongoDB. As a Full Stack Developer Intern at Unified Mentor, I built an e-commerce website for buying and renting furniture, handling both the frontend and backend. My projects include AVENOR, an online fashion store; RentEase, a furniture and appliance rental platform; and Tomato, a food delivery platform. Through them, I've worked on secure authentication, REST APIs, admin dashboards and Stripe payments. I'm looking for opportunities where I can contribute to real products, learn from experienced developers and keep improving. If you're hiring interns or working on something interesting, I'd be happy to connect.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    whileInView={{ opacity: 1 }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className='mt-12 grid items-start gap-6 lg:grid-cols-[1.5fr_0.7fr]'
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.05)] sm:p-8'
                    >
                        <div className='flex items-center gap-4'>
                            <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900'>
                                <Image className='w-6 brightness-0 invert' src={assets.code_icon} alt='Code icon' />
                            </div>
                            <div>
                                <h3 className='text-xl font-bold text-slate-900'>Skills & technologies</h3>
                                <p className='mt-1 text-sm text-slate-500'>The tools I use to bring ideas to life</p>
                            </div>
                        </div>
                        <ul className='mt-7 flex flex-wrap gap-4'>
                            {skillPills.map((skill) => (
                                <motion.li
                                    whileHover={{ y: -5 }}
                                    key={skill}
                                    className='rounded-full border border-slate-300 bg-white hover:bg-orange-50/30 px-4 py-2 text-sm font-medium transition hover:border-orange-600 text-slate-700 hover:text-orange-700 hover:shadow-md shadow-orange-700/50'
                                >
                                    {skill}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        whileInView={{ y: 0, opacity: 1 }}
                        initial={{ y: 20, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.45 }}
                        className='rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.05)] sm:p-8'
                    >
                        <h3 className='text-xl font-bold text-slate-900'>Tools I use</h3>
                        <p className='mt-1 text-sm text-slate-500'>My everyday toolkit</p>
                        <ul className='mt-6 grid grid-cols-4 gap-3 lg:grid-cols-2'>
                            {toolsData.map((tool, index) => (
                                <motion.li
                                    whileHover={{ y: -4 }}
                                    key={index}
                                    className='flex aspect-square items-center justify-center rounded-2xl border border-slate-200 hover:bg-orange-50/30 bg-white transition hover:border-orange-600 text-slate-700 hover:text-orange-700 hover:shadow-md shadow-orange-700/50'
                                >
                                    <Image src={tool} alt='Developer tool' className='w-8' />
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default About
