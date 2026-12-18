import { assets } from '@/assets/assets'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' }
]

const Navbar = () => {
    const [isScroll, setIsScroll] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 25)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    useEffect(() => {
        const sections = document.querySelectorAll('section[id], header[id]')

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntry = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

                if (visibleEntry) {
                    setActiveSection(visibleEntry.target.id)
                }
            },
            { threshold: [0.3, 0.6, 0.85], rootMargin: '-10% 0px -40% 0px' }
        )

        sections.forEach((section) => observer.observe(section))
        return () => observer.disconnect()
    }, [])

    return (
        <>
            <nav className={`fixed left-0 top-0 z-50 w-full px-5 py-4 transition-all duration-300 lg:px-8 xl:px-[8%] ${isScroll ? 'bg-white/75 shadow-[0_15px_40px_rgba(15,23,42,0.06)] backdrop-blur-xl' : 'bg-transparent'}`}>
                <div className='mx-auto flex max-w-6xl items-center justify-between'>
                    <a href='#home' className='flex items-end justify-center gap-1 font-amaranth text-3xl tracking-wider text-slate-900 md:text-4xl'>
                        Sujal
                        <span className='mb-2 h-2.5 w-2.5 rounded-full bg-orange-500' />
                    </a>

                    <ul className={`hidden items-center gap-1 rounded-full border border-white/80 p-1.5 text-sm font-medium text-slate-700 shadow-[0_8px_30px_rgba(15,23,42,0.08)] md:flex ${isScroll ? 'bg-white/85 backdrop-blur-xl' : 'bg-white/65 backdrop-blur-lg'}`}>
                        {navItems.map((item) => {
                            const isActive = activeSection === item.href.replace('#', '')

                            return (
                                <li key={item.href}>
                                    <a
                                        href={item.href}
                                        aria-current={isActive ? 'location' : undefined}
                                        className={`relative isolate inline-flex items-center justify-center rounded-full px-4 py-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                                            isActive
                                                ? 'font-semibold text-white'
                                                : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-950'
                                        }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId='active-nav-pill'
                                                className='absolute inset-0 -z-10 rounded-full bg-slate-900 shadow-md shadow-slate-900/15'
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        {item.label}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>

                    <div className='flex items-center gap-4'>
                        <a href='#contact' className='hidden items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:flex'>
                            Contact
                            <Image src={assets.arrow_icon} alt='Arrow' className='w-3' />
                        </a>

                        <button
                            className='ml-3 block rounded-full border border-slate-200 bg-white/80 p-2.5 shadow-sm transition hover:scale-105 md:hidden'
                            onClick={() => setIsMenuOpen(true)}
                            type='button'
                            aria-label='Open menu'
                        >
                            <Image src={assets.menu_black} alt='Menu' className='w-5' />
                        </button>
                    </div>
                </div>
            </nav>

            <div
                onClick={() => setIsMenuOpen(false)}
                className={`fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm transition-all duration-300 md:hidden ${isMenuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            />

            <ul
                className={`fixed right-0 top-0 z-50 flex h-screen w-72 flex-col gap-4 bg-white/95 px-6 py-20 shadow-2xl transition-all duration-300 md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <button type='button' className='absolute right-6 top-6' onClick={() => setIsMenuOpen(false)} aria-label='Close menu'>
                    <Image src={assets.close_black} alt='Close menu' className='w-5 cursor-pointer' />
                </button>

                {navItems.map((item) => {
                    const isActive = activeSection === item.href.replace('#', '')

                    return (
                        <li key={item.href}>
                            <a
                                onClick={() => setIsMenuOpen(false)}
                                className={`flex items-center justify-between rounded-2xl px-4 py-3 font-medium transition ${
                                    isActive
                                        ? 'bg-slate-900 text-white'
                                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                }`}
                                href={item.href}
                            >
                                {item.label}
                                <span className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-orange-400' : 'bg-slate-300'}`} />
                            </a>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

export default Navbar
