import React, { useState } from 'react'

import student from "../../assets/student.png";

export default function Fingma() {
  const [showPassword, setShowPassword] = useState(false);
  const [activeAction, setActiveAction] = useState(null);
  return (
    <div className='flex content-center justify-center px-3 py-4 sm:px-6 lg:p-0'>
    <div className='relative overflow-hidden w-full max-w-[1171px] lg:w-[1171px] min-h-0 lg:h-[855px] flex flex-col lg:flex-row border px-4 py-8 sm:p-8 lg:p-0 lg:mt-2 lg:ml-21 bg-[#925FE2] rounded-2xl'>



        {/* section 1 */}
        <div className='w-full lg:w-auto flex flex-col items-center lg:items-start'>
        <div
          className='group relative overflow-hidden w-full max-w-[424px] lg:w-[424px] min-h-[380px] lg:h-[414px] lg:ml-[71px] lg:mt-[182px] flex flex-col rounded-[30px] border border-white/25 backdrop-blur-xl transition-all duration-500 ease-out hover:border-white/45 hover:shadow-[0_20px_50px_rgba(124,58,237,0.45)]'
          style={{
            // Layer 4: Base Linear gradient (20% opacity; Layer 3 is hidden in Figma)
            background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.2) 34%, rgba(102, 102, 102, 0.2) 100%)',
          }}
        >
            {/* Animated Radial Layer 1 (20% opacity) - shifts & scales on hover */}
            <div
              className='pointer-events-none absolute inset-0 transition-transform duration-700 ease-in-out group-hover:-translate-x-10 group-hover:-translate-y-8 group-hover:scale-125'
              style={{
                background: 'radial-gradient(circle at 85% 85%, rgba(255, 59, 48, 0.2) 0%, rgba(255, 255, 255, 0.2) 100%)',
              }}
            />

            {/* Animated Radial Layer 2 (80% opacity -> stop opacity * 0.8) - shifts & mixes on hover */}
            <div
              className='pointer-events-none absolute inset-0 transition-transform duration-700 ease-in-out group-hover:translate-x-12 group-hover:translate-y-10 group-hover:scale-125'
              style={{
                background: 'radial-gradient(circle at 25% 30%, rgba(255, 0, 0, 0.56) 12%, rgba(255, 99, 99, 0.59) 42%, rgba(255, 255, 255, 0.64) 87%)',
              }}
            />

            <form
              onSubmit={(e) => e.preventDefault()}
              className='relative z-10 w-full px-5 sm:px-7 lg:px-0 lg:w-[368px] mx-auto pt-[32px] pb-[28px] flex flex-col'
            >
                <h1 className='text-4xl font-semibold text-white text-center'>Login</h1>
                <p className='mt-5 text-sm text-white/85'>Enter your account details</p>

                <div className='mt-5 flex flex-col gap-4'>
                    <div className='border-b border-white/40 focus-within:border-white transition-colors'>
                        <input
                          type='text'
                          placeholder='Username'
                          className='w-full bg-transparent py-2 text-sm text-white placeholder:text-white/70 outline-none'
                        />
                    </div>

                    <div className='flex items-center border-b border-white/40 focus-within:border-white transition-colors'>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder='Password'
                          className='w-full bg-transparent py-2 text-sm text-white placeholder:text-white/70 outline-none'
                        />
                        <button
                          type='button'
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className='ml-2 text-white/75 hover:text-white transition-colors cursor-pointer'
                        >
                            {showPassword ? (
                              <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                <path strokeLinecap='round' strokeLinejoin='round' d='M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-4-10-7a10.6 10.6 0 013.29-4.568M6.228 6.228A9.97 9.97 0 0112 5c5 0 9 4 10 7a10.62 10.62 0 01-2.01 3.31M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                <path strokeLinecap='round' strokeLinejoin='round' d='M3 3l18 18' />
                              </svg>
                            ) : (
                              <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                <path strokeLinecap='round' strokeLinejoin='round' d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                                <path strokeLinecap='round' strokeLinejoin='round' d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' />
                              </svg>
                            )}
                        </button>
                    </div>
                </div>

                <button
                  type='button'
                  className='self-start mt-3 text-xs text-white/80 hover:text-white transition-colors cursor-pointer'
                >
                  Forgot Password?
                </button>

                <button
                  type='submit'
                  className='mt-6 w-full h-[47px] rounded-3xl  text-white text-lg font-medium  bg-white/30 border border-white/20 backdrop-blur-xl shadow-xl backdrop-saturate-150 hover:opacity-90 active:scale-[0.98] transition cursor-pointer'
                  // className='mt-6 w-full h-[47px] rounded-3xl  text-white text-lg font-medium  hover:opacity-90 bg-[radial-gradient(60%_80%_at_50%_50%,#8B5CF6_10%,#06B6D4_100%)] active:scale-[0.98] transition cursor-pointer'
                >
                  Login
                </button>
            </form>

            


        </div >
        <div className='flex flex-row justify-center lg:justify-start mt-6 lg:mt-[70px] lg:ml-[170px]'>
              <button
                type='button'
                onClick={() => setActiveAction('click')}
                className={`flex w-[95px] h-[46px] rounded-l-3xl justify-center items-center text-white font-medium cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-purple-500 hover:shadow-[0_8px_20px_rgba(147,51,234,0.6)] active:scale-90 active:translate-y-0.5 ${
                  activeAction === 'click'
                    ? 'bg-purple-500 '
                    : ' bg-white/30 border border-white/20 backdrop-blur-xl shadow-xl backdrop-saturate-150 '
                }`}
              >
                Click here
              </button>
              <button
                type='button'
                onClick={() => setActiveAction('sign')}
                className={`flex ml-4 w-[70px] h-[46px] rounded-r-3xl justify-center items-center text-white font-medium cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-purple-500 hover:shadow-[0_8px_20px_rgba(147,51,234,0.6)] active:scale-90 active:translate-y-0.5 ${
                  activeAction === 'sign'
                    ? 'bg-purple-500'
                    : ' bg-white/30 border border-white/20 backdrop-blur-xl shadow-xl backdrop-saturate-150 '
                }`}
                
              >
                sign


              </button>
  
        </div>

        </div>
        {/* section 2 */}
        <div className='w-full lg:w-auto flex flex-col items-center lg:items-start mt-10 lg:mt-0'>
            <div className='w-full lg:w-auto text-center lg:text-left'>
                <div className='w-full max-w-[463px] lg:w-[463px] lg:h-[131px] mx-auto lg:mx-0 lg:ml-[100px] lg:mt-[104px]'>
                    <h1 className='text-4xl sm:text-5xl lg:text-7xl font-bold text-amber-50'>Welcome to</h1>
                    <h1 className='text-4xl sm:text-5xl lg:text-7xl text-amber-50'>student portal </h1>

                </div>
                

            </div>


                <div className='w-full max-w-[320px] sm:max-w-[440px] lg:max-w-none lg:w-[652px] h-auto lg:h-[552px] mt-8 lg:mt-10 lg:ml-7'>
                    <img src={student} alt="Student illustration" className='w-full h-auto lg:h-full object-contain transition-transform duration-500 lg:hover:translate-x-[-50px]' />
                </div>
        </div>
    </div>
    </div>
  )
}

