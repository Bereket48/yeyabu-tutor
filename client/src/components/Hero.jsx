import React from 'react'
import bg from '../assets/bg.jpg'
import { Link } from 'react-router-dom';

const Hero = () => {


  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={bg}
          alt="Students learning math"
          className="w-full h-full object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative w-full max-w-6xl mx-auto px-6">
       <div className="max-w-xl ml-auto flex flex-col justify-center h-full space-y-10
                    bg-black/40 backdrop-blur-md rounded-3xl p-6
                    md:bg-transparent md:backdrop-blur-0 md:p-0">


          {/* Badge */}
          <div className="inline-flex items-center px-5 py-2 rounded-full bg-blue-100">
            <span className="text-blue-900 font-bold text-lg">
              🤖 AI የሂሳብ አጋዥ
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight amharic
  text-white md:text-transparent md:bg-clip-text
  md:bg-gradient-to-r md:from-blue-900 md:to-blue-600">

            <span className="md:bg-clip-text md:text-transparent
  md:bg-gradient-to-r md:from-blue-800 md:to-indigo-700">

              ኢቫንጋዲ
            </span>{' '}
           <span className="md:bg-clip-text md:text-transparent
  md:bg-gradient-to-r md:from-blue-800 md:to-indigo-700">

              የሂሳብ አጋዥ
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl font-semibold amharic
  text-white md:text-transparent md:bg-clip-text
  md:bg-gradient-to-r md:from-blue-900 md:to-blue-700 leading-relaxed">

            ለ5ተኛ ክፍል ተማሪዎች የተዘጋጀ አርቴፊሻል ኢንተለጀንስ።
            ያልተረዱትን የሂሳብ ርዕሶች ቀላል እና ደስ በሚል መንገድ ያስረዳል።
          </p>

          {/* Actions */}
          <div className="flex gap-6">
            <button
              className="flex-1 bg-blue-700 hover:bg-blue-800 text-white text-xl font-bold py-4 rounded-xl transition active:scale-95"
              >
            <Link to="/chat">
              🤔 ጥያቄ ጠይቅ
              </Link>
            </button>

            <button
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xl font-bold py-4 rounded-xl transition active:scale-95"
              >
             <Link to="/read">
              📘 መፅሀፍ አንብብ
              </Link>
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
