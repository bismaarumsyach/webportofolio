'use client'
import { useEffect, useState } from 'react'
import { aboutdata } from '@/app/types/aboutdata'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import AboutSkeleton from '../../Skeleton/AboutUs'

const Aboutus = () => {
  // fetch about data
  const [about, setAbout] = useState<aboutdata[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setAbout(data.Aboutdata)
      } catch (error) {
        console.error('Error fetching services:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    // <section id='About' className=' bg-cover bg-center overflow-hidden'>
    //   <div className='container mx-auto max-w-7xl px-4 relative z-1'>
    //     <div className='p-12 bg-grey rounded-3xl'>
    //       <Image
    //         src='/images/aboutus/dots.svg'
    //         width={100}
    //         height={100}
    //         alt='dots-image'
    //         className='absolute bottom-1 -left-20'
    //       />
    //       {/* <p className='text-center text-primary text-lg tracking-widest uppercase mt-10'>
    //         about us
    //       </p> */}
    //       <h2 className='text-center pb-12'>About me</h2>
    //       {/* <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16 mt-10'>
    //         {loading
    //           ? Array.from({ length: 3 }).map((_, index) => (
    //               <AboutSkeleton key={index} />
    //             ))
    //           : about.map((item, i) => (
    //               <div
    //                 key={i}
    //                 className='hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group'>
    //                 <h5 className='group-hover:text-white mb-5'>
    //                   {item.heading}
    //                 </h5>
    //                 <Image
    //                   src={item.imgSrc}
    //                   alt={item.imgSrc}
    //                   width={100}
    //                   height={100}
    //                   className='mb-5'
    //                 />
    //                 <p className='text-lg font-normal text-black group-hover:text-white mb-5'>
    //                   {item.paragraph}
    //                 </p>
    //                 <Link
    //                   href='#'
    //                   className='text-18 font-semibold text-primary hover-underline flex items-center'>
    //                   {item.link}
    //                   <Icon
    //                     icon='tabler:chevron-right'
    //                     width='20'
    //                     height='20'
    //                   />
    //                 </Link>
    //               </div>
    //             ))}
    //       </div> */}

    //     </div>
    //   </div>
    // </section>
    <section id="About" className="relative overflow-hidden py-20">
      <div className="container mx-auto max-w-7xl px-4 relative z-10">
        <div className="bg-grey rounded-3xl px-6 py-12 sm:px-10 lg:px-16">
          
          {/* decorative dots */}
          <img
  src="/images/aboutus/dots.svg"
  alt=""
  className="absolute -bottom-6 -left-10 w-[100px] h-auto opacity-40 hidden lg:block"
/>


          {/* heading */}
          <div className="text-center mb-12">
            {/* <span className="text-primary text-sm font-semibold tracking-widest uppercase">
              About Me
            </span> */}
            <h2 className="mt-3">Get to know me</h2>
          </div>

          {/* content */}
          <div className="flex justify-center">
            <p className="max-w-3xl text-center text-base sm:text-lg leading-relaxed text-gray-700">
              I am a software engineering graduate from Politeknik STMI Jakarta with a
              strong interest in understanding business processes and translating
              requirements into practical digital solutions. I enjoy working in a
              structured environment, collaborating with teams, and approaching
              problems analytically to deliver efficient and scalable systems. I am
              continuously developing my skills to adapt to new challenges and
              create solutions that bring real value to users and organizations.
            </p>
          </div>

        </div>
      </div>
    </section>

  )
}

export default Aboutus
