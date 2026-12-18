import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'motion/react'

const Contact = () => {
    const [result, setResult] = useState('')

    const onSubmit = async (event) => {
        event.preventDefault()
        setResult('Sending....')
        const formData = new FormData(event.target)

        formData.append('access_key', '6809ebfd-fdc1-468b-9ce3-d4ee9b813bfa')

        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData,
        })

        const data = await response.json()

        if (data.success) {
            setResult('Form Submitted Successfully')
            event.target.reset()
        } else {
            console.log('Error', data)
            setResult(data.message)
        }
    }

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='scroll-mt-24 px-5 py-20 md:px-10 lg:px-[8%]'
            id='contact'
        >
            <div className='mx-auto max-w-6xl'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className='text-center'
                >
                    <p className='text-sm font-semibold uppercase tracking-[0.28em] text-orange-600'>Connect with me</p>
                    <h2 className='mt-3 text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl'>Get In Touch</h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className='mx-auto mt-6 max-w-2xl text-center text-base leading-7 text-slate-600 md:text-lg'
                >
                    I&apos;m open to freelance work, collaborative projects, and full-time opportunities where I can build modern web experiences and solve real product challenges.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className='mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)]'
                >
                    <div className='grid gap-0 lg:grid-cols-[0.85fr_1.15fr]'>
                        <div className='relative isolate overflow-hidden bg-slate-900 p-8 text-white lg:p-10'>
                            <div className='pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10' />
                            <div className='pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10' />
                            <div className='relative'>
                                <p className='text-sm font-semibold uppercase tracking-[0.28em] text-orange-300'>Let&apos;s talk</p>
                                <h3 className='mt-4 text-3xl font-bold tracking-[-0.06em]'>Have a project in mind?</h3>
                                <p className='mt-5 max-w-md text-base leading-7 text-slate-300'>I&apos;d love to hear about it. Reach out and let&apos;s create something meaningful together.</p>

                                <a
                                    href='mailto:sujalvalsur11@gmail.com'
                                    className='mt-10 inline-flex items-center gap-3 text-sm font-medium text-white transition hover:text-orange-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300'
                                >
                                    <span className='flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10'>
                                        <Image src={assets.mail_icon} alt='Mail icon' className='w-5' />
                                    </span>
                                    <span className='break-all'>sujalvalsur11@gmail.com</span>
                                </a>
                            </div>
                        </div>

                        <form onSubmit={onSubmit} className='p-8 lg:p-12'>
                            <p className='mb-7 text-lg font-semibold text-slate-900'>Send me a message</p>
                            <div className='grid gap-5 md:grid-cols-2'>
                                <motion.input
                                    initial={{ x: -30, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.8, duration: 0.5 }}
                                    name='name'
                                    type='text'
                                    placeholder='Enter your name'
                                    required
                                    className='rounded-xl border border-slate-200 bg-white p-4 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100'
                                />
                                <motion.input
                                    initial={{ x: 30, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.9, duration: 0.5 }}
                                    name='email'
                                    type='email'
                                    placeholder='Enter your email'
                                    required
                                    className='rounded-xl border border-slate-200 bg-white p-4 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100'
                                />
                            </div>

                            <motion.textarea
                                initial={{ y: 40, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                name='message'
                                rows={6}
                                placeholder='Enter your message'
                                required
                                className='mt-5 w-full rounded-xl border border-slate-200 bg-white p-4 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100'
                            />

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                                type='submit'
                                className='mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-8 py-3 text-sm font-semibold text-white shadow-md shadow-orange-600/15 transition hover:-translate-y-0.5 hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2'
                            >
                                Submit now
                                <Image src={assets.right_arrow_white} alt='right-arrow' className='w-4' />
                            </motion.button>

                            {result && <p className='mt-4 text-sm text-slate-600'>{result}</p>}
                        </form>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default Contact
