import { assets, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'
import { motion } from 'motion/react'

const Services = () => {
  const experienceItems = [
    {
      title: 'Intern - Full Stack Developer',
      company: 'Unified Mentor',
      period: 'January 2026 – April 2026',
      location: 'Gurugram, Haryana',
      points: [
        'Developed real-time projects on live problems and solved JavaScript challenges.',
        'Built a full-stack e-commerce platform for buying and renting furniture with both frontend and backend ownership.',
        'Designed responsive interfaces and implemented RESTful APIs with Node.js, Express, and MongoDB.',
        'Attended training on APIs, backend development, and databases.'
      ]
    }
  ]

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className='scroll-mt-24 px-5 py-20 md:px-10 lg:px-[8%]'
      id='services'
    >
      <div className='mx-auto max-w-6xl'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='text-center'
        >
          <p className='text-sm font-semibold uppercase tracking-[0.28em] text-orange-600'>Experience</p>
          <h2 className='mt-3 text-4xl font-black tracking-[-0.06em] text-slate-900 sm:text-5xl'>My Journey</h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className='mx-auto mt-6 max-w-2xl text-center text-base leading-7 text-slate-600 md:text-lg'
        >
          I build practical digital products and continuously grow by working on real-world projects, backend architecture, and user-focused interfaces.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className='mt-12 grid gap-6'
        >
          {experienceItems.map(({ title, company, period, location, points }, index) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={index}
              className='rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_50px_rgba(15,23,42,0.04)]'
            >
              <div className='flex flex-col gap-2 md:flex-row md:items-end md:justify-between'>
                <div>
                  <p className='text-sm font-semibold uppercase tracking-[0.2em] text-orange-600'>Experience</p>
                  <h3 className='mt-2 text-2xl font-bold text-slate-900'>{title}</h3>
                </div>
                <div className='text-sm text-slate-500 md:text-right'>
                  <div className='font-semibold text-slate-700'>{company}</div>
                  <div>{period}</div>
                  <div>{location}</div>
                </div>
              </div>

              <ul className='mt-6 space-y-3 text-base leading-7 text-slate-600'>
                {points.map((point, pIndex) => (
                  <li key={pIndex} className='flex gap-3'>
                    <span className='mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-orange-500' />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className='mt-8'>
                <a
                  href='https://drive.google.com/file/d/1NsfAcdOq-_LHlBRMLxz3u7YxKl777igk/view?usp=drive_link'
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200 transition duration-300 hover:-translate-y-0.5 hover:bg-slate-800'
                >
                  See my certificate
                  <Image src={assets.right_arrow_white} alt='Right arrow' className='w-4' />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Services
