import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const Counter = ({ value, suffix }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        let start = 0
        const duration = 1200
        const stepTime = Math.max(20, Math.floor(duration / value))

        const timer = setInterval(() => {
            start += 1
            setCount(start)

            if (start >= value) {
                clearInterval(timer)
            }
        }, stepTime)

        return () => clearInterval(timer)
    }, [value])

    return (
        <div className='text-2xl font-black tracking-[-0.06em] text-slate-900 sm:text-3xl'>
            {count}
            <span className='ml-1 text-base font-semibold text-slate-600'> {suffix}</span>
        </div>
    )
}

const Header = () => {
    return (
        <header id='home' className='relative isolate min-h-screen overflow-hidden bg-white text-slate-900'>
            <div className='relative mx-auto flex min-h-screen w-11/12 max-w-6xl items-center py-24'>
                <div className='grid w-full items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]'>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className='mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm'
                        >
                            <span className='h-2 w-2 rounded-full bg-orange-500' />
                            Hi, I&apos;m Sujal Valsur
                            <Image src={assets.hand_icon} alt='Waving hand' className='w-6' />
                        </motion.h3>

                        <motion.h1
                            initial={{ opacity: 0, y: 28 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.35 }}
                            className='max-w-xl border-l-4 border-orange-500 pl-5 text-4xl font-black leading-[0.95] tracking-[-0.08em] text-slate-900 sm:text-5xl lg:text-[5rem]'
                        >
                            <span className='block'>Full Stack</span>
                            <span className='block text-orange-600'>Developer</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.5 }}
                            className='mt-7 max-w-xl text-base leading-8 text-slate-600 md:text-lg'
                        >
                            I build responsive web applications, REST APIs, and database-driven platforms that turn business ideas into reliable digital products.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.6 }}
                            className='mt-8 flex flex-col gap-4 sm:flex-row'
                        >
                            <a
                                href='#contact'
                                className='inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800'
                            >
                                Contact me
                                <Image src={assets.right_arrow_white} alt='Right arrow' className='w-4' />
                            </a>

                            <a
                                href='/My Resume.pdf'
                                download
                                className='inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-900 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-md'
                            >
                                My Resume
                                <Image src={assets.download_icon} alt='Download' className='w-4' />
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className='relative flex justify-center lg:justify-end'
                    >
                        <div className='relative mx-auto w-full max-w-md lg:mr-0'>
                            <div className='absolute -bottom-4 -left-4 h-28 w-28 rounded-3xl bg-orange-500 sm:-left-6' />
                            <div className='absolute -right-3 -top-3 h-24 w-24 rounded-full border border-slate-200 sm:-right-5 sm:-top-5' />
                            <div className='relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-2.5 shadow-[0_35px_80px_rgba(15,23,42,0.12)]'>
                                <div className='relative overflow-hidden rounded-[1.5rem]'>
                                    <Image
                                        src={assets.profile_img}
                                        alt='Sujal Valsur profile'
                                        className='h-[380px] w-full object-cover object-center sm:h-[440px]'
                                        loading='eager'
                                    />
                                    <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent px-6 pb-6 pt-16 text-white'>
                                        <p className='text-xs font-semibold uppercase tracking-[0.2em] text-orange-300'>Portfolio</p>
                                        <p className='mt-1 text-xl font-semibold'>Sujal Valsur</p>
                                        <p className='mt-1 text-sm text-white/80'>Full Stack Web Developer</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </header>
    )
}

export default Header
