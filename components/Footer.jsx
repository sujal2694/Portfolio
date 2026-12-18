import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <footer className='border-t border-slate-200 px-5 pb-8 pt-12 md:px-10 md:pt-14 lg:px-[8%]'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid gap-10 border-b border-slate-200 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16'>
          <div>
            <a href='#home' className='inline-flex items-end gap-1 font-amaranth text-4xl tracking-wider text-slate-900'>
              Sujal
              <span className='mb-2 h-2.5 w-2.5 rounded-full bg-orange-500' />
            </a>
            <p className='mt-3 max-w-sm text-sm leading-6 text-slate-600'>
              Thanks for visiting. Let&apos;s connect and create something great together.
            </p>
            <a
              href='mailto:sujalvalsur11@gmail.com'
              className='mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2'
            >
              <Image src={assets.mail_icon} alt='Mail icon' className='w-5 shrink-0' />
              <span className='break-all'>sujalvalsur11@gmail.com</span>
            </a>
          </div>

          <div>
            <h2 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-900'>Explore</h2>
            <ul className='mt-4 space-y-3 text-sm text-slate-600'>
              <li><a href='#home' className='transition hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500'>Home</a></li>
              <li><a href='#about' className='transition hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500'>About</a></li>
              <li><a href='#projects' className='transition hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500'>Projects</a></li>
            </ul>
          </div>

          <div>
            <h2 className='text-sm font-semibold uppercase tracking-[0.2em] text-slate-900'>Connect</h2>
            <ul className='mt-4 space-y-3 text-sm text-slate-600'>
              <li><a target='_blank' rel='noreferrer' href='https://github.com/sujal2694' className='transition hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500'>GitHub <span aria-hidden='true'>↗</span></a></li>
              <li><a target='_blank' rel='noreferrer' href='https://www.linkedin.com/in/sujal-valsur' className='transition hover:text-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500'>LinkedIn <span aria-hidden='true'>↗</span></a></li>
            </ul>
          </div>
        </div>

        <p className='pt-6 text-center text-xs text-slate-500'>
          © {new Date().getFullYear()} Sujal Valsur. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
