'use client'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Icon } from '@iconify/react/dist/iconify.js'

const Hero = () => {
  const leftAnimation = {
    initial: { x: '-100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  const rightAnimation = {
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: '100%', opacity: 0 },
    transition: { duration: 0.6 },
  }

  return (
    <section className='relative overflow-hidden z-1'>
      <div className='container mx-auto pt-24 max-w-7xl px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-12 justify-center items-center'>
          <div className='xl:col-span-6 xl:col-start-2 lg:col-span-6 md:col-span-12 sm:col-span-12'>
            <div className='py-2 px-5 bg-primary/15 rounded-full w-fit'>
              <p className='text-primary text-lg font-bold'>SOFTWARE ENGINEER</p>
            </div>

            <h1 className="
              mt-4 
              text-3xl 
              sm:text-4xl 
              lg:text-5xl 
              font-bold 
              leading-tight
            ">
              Hi, I'm <span className="text-primary">Bisma Arumsyach</span>
            </h1>


            <p className="mt-4 text-lg text-gray-600">
              Building modern solutions for modern problems.
            </p>
            <Link href={'#'}>
              <button
                className="
                  w-fit
                  bg-primary 
                  text-white 
                  font-semibold
                  rounded-full
                  mt-8

                  text-base px-6 py-3        /* mobile */
                  sm:text-lg sm:px-8 sm:py-4 /* tablet */
                  lg:text-xl lg:px-12 lg:py-5 /* desktop */

                  hover:bg-darkmode
                "
              >
                View Projects
              </button>

            </Link>
          </div>
          <div className="xl:col-span-4 lg:col-span-6 hidden lg:flex justify-center">
            <div className="relative flex justify-center items-center">
              {/* glow */}
              <div className="absolute w-80 h-80 xl:w-96 xl:h-96 bg-primary/20 rounded-full blur-3xl"></div>

              {/* image */}
              <Image
                src="/images/hero/fotoprofilnobg.png"
                alt="foto profil"
                width={400}
                height={400}
                className="relative w-56 xl:w-64 h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
