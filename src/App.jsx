import React from "react";
import { SiLinuxserver } from "react-icons/si";

const App = () => {
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
        <>
            <style>
                {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
                    * {
                        font-family: "Poppins", sans-serif;
                    }
                `}
            </style>

            <section className='w-full bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-grid-gradient-img.png")] bg-cover bg-center bg-no-repeat px-4 pb-10'>
                 <nav className='flex items-center justify-between w-full md:px-16 lg:px-24 xl:px-32 py-4'>

                    <h1 className="text-2xl md:text-3xl font-medium tracking-tight flex justify-center gap-2 items-center">
                      <SiLinuxserver className="text-black-600"/> <span className="text-black-600">Home Server</span>
                    </h1>

                    {/* MENU LINKS */}
                    <div className={`max-md:fixed max-md:inset-0 max-md:bg-white/50 max-md:overflow-hidden max-md:transition-[width] max-md:duration-300 max-md:top-0 max-md:left-0 max-md:flex-col max-md:justify-center max-md:text-lg max-md:backdrop-blur flex items-center gap-8 ${ menuOpen ? 'max-md:w-full' : 'max-md:w-0' }`} >
                        <button class='md:hidden px-6 py-2.5 bg-[#4F39F6] hover:bg-[#3e2fcc] active:scale-95 rounded-full text-white text-sm'>GitHub Repo</button>
                        <button aria-label='close menu' className='size-6 md:hidden' onClick={() => setMenuOpen(false)}>
                            <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='lucide lucide-x'>
                                <path d='M18 6 6 18M6 6l12 12' />
                            </svg>
                        </button>
                    </div>

                    <button 
                      className='max-md:hidden px-6 py-2.5 bg-[#4F39F6] hover:bg-[#3e2fcc] active:scale-95 rounded-full text-white text-sm cursor-pointer' 
                      onClick={() =>
                        window.open(
                          "https://github.com/Manjunadhganta/Personal-Cloud-Server",
                          "_blank"
                        )
                      }
                      >GitHub Repository</button>

                    {/* BURGER MENU */}
                    <button aria-label='menu burger' className='size-6 md:hidden' onClick={() => setMenuOpen(true)}>
                        <svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='lucide lucide-align-justify'>
                            <path d='M3 12h18M3 18h18M3 6h18' />
                        </svg>
                    </button>
                </nav>
                <div className='w-full md:px-16 lg:px-24 xl:px-32 mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-8 py-6'>
                    {/* Left */}
                    <div className='flex flex-col items-start'>
                        <a href="https://github.com/Manjunadhganta/Personal-Cloud-Server" target="_blank" className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-full p-1 pr-3 text-sm mx-auto md:mx-0 mt-20">
                            <span className="bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
                                New
                            </span>
                            <p className="flex items-center gap-2 text-indigo-600">
                                <span className='text-sm'>Explore the Documentation</span>
                                <svg className="mt-px" width="6" height="9" viewBox="0 0 6 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="m1 1 4 3.5L1 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </p>
                        </a>

                        <h1 className="text-center lg:text-left text-neutral-900 text-4xl md:text-5xl lg:text-[52px]/16 leading-tight font-semibold max-w-[610px] mt-4">
                            Building a Modern Self-Hosted Homelab
                        </h1>

                        <p className="text-center lg:text-left text-base/7 text-neutral-600 max-w-md mt-4 mx-auto md:mx-0">
                            From hardware setup to secure remote access, media streaming, cloud storage, and automation—every step of this homelab journey is documented with architecture diagrams and deployment guides.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mt-8 mx-auto md:mx-0">
                            <a
                                href="https://github.com/Manjunadhganta/Personal-Cloud-Server"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-indigo-600 hover:bg-neutral-800 text-white px-6 py-3 rounded-full text-sm font-medium text-center transition"
                            >
                                Documentation
                            </a>

                            <a
                                href="https://www.linkedin.com/posts/manjunadh-reddy-ganta-94917b24b_homelabbing-always-fascinated-me-from-a-ugcPost-7477394871243407360-K4-y/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD3IgokBFHcIJ6MScBsFPOsdNmjnO0QCoTI"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border border-neutral-300 hover:bg-neutral-100 text-neutral-800 px-6 py-3 rounded-full text-sm font-medium text-center transition"
                            >
                                Read LinkedIn Post
                            </a>
                        </div>
                    </div>

                    {/* Right */}
                    <div className='w-full max-w-md md:max-w-lg'>
                        <img className='w-full h-auto object-contain' src="/pic2.png" alt="Dashboard Preview" />
                    </div>
                </div>

                <footer className="pt-8 pb-5 text-center text-xs md:text-sm text-neutral-500 mt-9">

                  <p>
                   Copyright © {new Date().getFullYear()} Manjunadh Ganta. All rights reserved.
                  </p>

                </footer>
            </section>
        </>
    )
}

export default App;