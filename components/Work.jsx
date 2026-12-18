'use client'

import { assets, workData } from '@/assets/assets'
import Image from 'next/image'
import React, { useRef } from 'react'
import { motion } from 'motion/react'

const Work = () => {
    const sliderRef = useRef(null)
    const isSlider = workData.length > 3

    const scrollProjects = (direction) => {
        if (!sliderRef.current) return

        const firstCard = sliderRef.current.firstElementChild
        const secondCard = firstCard?.nextElementSibling
        const cardWidth = firstCard?.getBoundingClientRect().width ?? sliderRef.current.clientWidth
        const gap = secondCard ? secondCard.offsetLeft - firstCard.offsetLeft - cardWidth : 0

        sliderRef.current.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: 'smooth',
        })
    }

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='scroll-mt-24 px-5 py-20 md:px-10 lg:px-[8%]'
            id='projects'
        >
            <div className='mx-auto max-w-6xl'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className='text-center'
                >
                    <p className='text-sm font-semibold uppercase tracking-[0.28em] text-orange-600'>My Portfolio</p>
                    <h2 className='mt-3 text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl'>Projects</h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className='mx-auto mt-6 max-w-2xl text-center text-base leading-7 text-slate-600 md:text-lg'
                >
                    I have built end-to-end projects across e-commerce, food delivery, and rental marketplaces, combining responsive UI design with secure backend architecture.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    ref={sliderRef}
                    className={`mt-12 -ml-[1%] w-[102%] gap-5 ${isSlider
                        ? 'flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                        : 'grid md:grid-cols-2 xl:grid-cols-3'
                    }`}
                >
                    {workData.map((project, index) => (
                        <motion.div
                            whileHover={{ y: -6 }}
                            transition={{ duration: 0.3 }}
                            key={index}
                            style={{ aspectRatio: `${workData[0].bgImage.width} / ${workData[0].bgImage.height}` }}
                            className={`group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_25px_50px_rgba(15,23,42,0.08)] ${
                                isSlider ? 'w-full flex-none snap-start md:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]' : ''
                            }`}
                        >
                            <div className='absolute inset-0 bg-cover bg-center' style={{ backgroundImage: `url(${project.bgImage.src})` }} />
                            <div className='absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent' />

                            <div className='absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white backdrop-blur-md transition duration-300 group-hover:bg-white/20'>
                                <div>
                                    <h3 className='text-base font-semibold'>{project.title}</h3>
                                    <p className='text-sm text-slate-200'>{project.description}</p>
                                </div>
                                <div className='flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-all duration-300 hover:bg-orange-400'>
                                    <a href={project.link} aria-label={`Contact for ${project.title}`}>
                                        <Image src={assets.send_icon} alt='Send Icon' className='w-4' />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {isSlider && (
                    <div className='mt-6 flex justify-end gap-3'>
                        <button
                            type='button'
                            onClick={() => scrollProjects(-1)}
                            aria-label='Previous projects'
                            className='flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition hover:bg-slate-100'
                        >
                            <span aria-hidden='true' className='text-xl'>&larr;</span>
                        </button>
                        <button
                            type='button'
                            onClick={() => scrollProjects(1)}
                            aria-label='Next projects'
                            className='flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition hover:bg-slate-100'
                        >
                            <span aria-hidden='true' className='text-xl'>&rarr;</span>
                        </button>
                    </div>
                )}

                {workData.length > 4 && (
                    <motion.a
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        href='#contact'
                        className='mx-auto my-16 flex w-max items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-8 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'
                    >
                        Show more
                        <Image src={assets.right_arrow_bold} alt='right-arrow' className='w-4' />
                    </motion.a>
                )}
            </div>
        </motion.section>
    )
}

export default Work
