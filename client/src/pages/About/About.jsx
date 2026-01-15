import React, { useEffect } from 'react'
import Header from '../../components/Header'
import { Link } from 'react-router-dom';
import saraImg from "../../assets/sarr.jpeg"; 
import ab from "../../assets/abenezer.jpeg"; 
import ad from "../../assets/add.jpeg"; 
import bek from "../../assets/be.jpeg"; 
import per from "../../assets/person.jpeg"; 
import gir from "../../assets/gir.jpeg"; 

const About = () => {
  useEffect(() => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}, [])

  // Developer data with placeholder images
  const developers = [
    {
      id: 1,
      name: "በረከት አባተ",
      role: "Backend Dev",
      profession: "DevOps & Fullstack developer",

      image: bek,
      link: "https://example.com/bek",
      color: "from-blue-400 to-blue-600",
    },
    {
      id: 2,
      name: "አዲስአለም ጫኔ",
      role: "Backend Developer",
      profession: "DevOps & Fullstack developer",

      image: ad,
      link: "https://example.com/ad",
      color: "from-green-400 to-green-600",
    },
    {
      id: 3,
      name: "አቤነዘር ዘወገ",
      role: "UI/UX Designer",
      profession: "DevOps & Fullstack developer",

      image: ab,
      link: "https://example.com/ab",
      color: "from-purple-400 to-purple-600",
    },
    {
      id: 4,
      name: "ሳራ ሀይሉ",
      role: "Content Creator",
      profession: "DevOps & Fullstack developer",

      image: saraImg,
      link: "https://example.com/sara",
      color: "from-pink-400 to-pink-600",
    },
    {
      id: 5,
      name: "ሰላም ኪዳኔ",
      role: "Content Creator",
      profession: "DevOps & Fullstack developer",
      image: per,
      link: "https://example.com/per",
      color: "from-orange-400 to-orange-600",
    },
    {
      id: 6,
      name: "ግርማይ አድሓኖም",
      role: "documentation",
      profession: "DevOps & Fullstack developer",
     
      image: gir,
      link: "https://example.com/per",
      color: "from-teal-400 to-teal-600",
    },
  ];

  return (
    <>
      <Header />
      <div className="font-sans bg-gradient-to-b from-white to-gray-50 min-h-screen">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex flex-col lg:flex-row items-center">
              {/* Left: Text Content */}
              <div className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0">
                <div className="inline-block mb-6">
                  <span className="bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 text-sm font-semibold px-6 py-3 rounded-full shadow-md">
                    ስለእኛ
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                  የኢትዮጵያ ተማሪዎችን
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
                    {" "}
                    የሚያገለግል{" "}
                  </span>
                  መሣሪያ
                </h1>

                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  እኛ የኢትዮጵያ ትምህርትን ለዘመናዊት ዘመን እናልፋለን። ለ5ኛ ክፍል ተማሪዎች ቀላል፣ አስደሳች
                  እና ውጤታም የሆነ የትምህርት ልምድ እንፈጥራለን። በዚህ ማዕከል ተማሪዎች የሚያገኙት ትምህርት
                  እውነተኛ ጥናት በመሆኑ አስተማሪ የሚሆነውን እናዘጋጃለን። እኛ ተማሪዎችን በግልፅ እና በአስተምህሮ
                  መንገድ እንመራለን፣ በአስደሳች ተግባራት እና ልዩ የትምህርት አቀራረቦች እንዲማሩ እንደሚያስችላቸው
                  እናረጋግጣለን።
                </p>

                <div className="space-y-4 mb-10">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 text-lg">✓</span>
                    </div>
                    <p className="text-gray-700 text-lg">
                      ለ5ኛ ክፍል ተማሪዎች የተዘጋጀ ጥራቱ የተረጋገጠ የትምህርት የPDF ልምምድ መፅሐፍ
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 text-lg">🎮</span>
                    </div>
                    <p className="text-gray-700 text-lg">
                      ለAI ማንኛውንም ጥያቄ መጠየቅ የሚቻልበት አማራጭ ንግግር (ቀላል እና ለልጆች የሚስብ)
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-purple-600 text-lg">📱</span>
                    </div>
                    <p className="text-gray-700 text-lg">በሁሉም መሳሪያዎች ላይ የሚሰራ</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/chat">
                    <button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      ትምህርቶችን ይጀምሩ
                    </button>
                  </Link>
                  <a href="tel:+2519123456789">
                    <button className="border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50 font-bold text-lg py-4 px-8 rounded-2xl transition-all duration-300">
                      ይደውሉልን
                    </button>
                  </a>
                </div>
              </div>

              {/* Right: Image */}
              <div className="lg:w-1/2 relative">
                <div className="relative z-10 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img
                    src="https://www.shutterstock.com/image-photo/children-using-laptops-school-africa-600nw-2547522299.jpg"
                    alt="Ethiopian students learning"
                    className="rounded-2xl shadow-lg w-full h-auto"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-2xl shadow-xl">
                    <p className="text-3xl font-bold">10+</p>
                    <p className="text-sm">ተማሪዎች አሁን ይማራሉ</p>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-r from-yellow-200 to-yellow-300 rounded-full opacity-20 z-0"></div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-r from-blue-200 to-blue-300 rounded-full opacity-20 z-0"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                የኛ ተልዕኮ 🎯
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                እያንዳንዱ ኢትዮጵያዊ ልጅ ከፍተኛ ጥራት ያለው ትምህርት እንዲያገኝ ማድረግ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-6">💡</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  እውቀትን ማስተናገድ
                </h3>
                <p className="text-gray-700">
                  የትምህርት ይዘቶችን ለልጆች ቀላል እና አስደሳች አድርገን እናቀርባለን።
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-6">🌟</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  ችሎታን ማሳደግ
                </h3>
                <p className="text-gray-700">
                  ተማሪዎች አዳዲስ ክህሎቶችን እንዲያዳብሩ እንረዳቸዋለን።
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-6">🚀</div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  ወደፊት ማምጣት
                </h3>
                <p className="text-gray-700">
                  የዘመኑን ቴክኖሎጂ በመጠቀም ትምህርትን እናሻሽላለን።
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Developers Team Section */}
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                የኛ ቡድን 👨‍💻👩‍💻
              </h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                ይህንን አስደናቂ መድረክ የሰሩት ብቃት ያላቸው ሙያተኞች
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {developers.map((dev) => (
                <div
                  key={dev.id}
                  className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-transparent transform hover:-translate-y-2"
                >
                  {/* Top Image with Gradient Overlay */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={dev.image}
                      alt={dev.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${dev.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {dev.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {dev.profession}
                        </p>
                      </div>
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${dev.color} text-white`}
                      >
                        {dev.role}
                      </span>
                    </div>

                    <p className="text-gray-700 mb-6">{dev.bio}</p>

                    <div className="flex items-center justify-between">
                      <a
                        href={dev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors"
                      >
                        <span>ግል ድህረ ገጽ</span>
                        <span className="ml-2 transform group-hover:translate-x-1 transition-transform">
                          →
                        </span>
                      </a>

                      <div className="flex space-x-3">
                        <button className="w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-100 flex items-center justify-center transition-colors">
                          <span>📘</span>
                        </button>
                        <button className="w-8 h-8 rounded-full bg-gray-100 hover:bg-green-100 flex items-center justify-center transition-colors">
                          <span>💼</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Corner */}
                  <div
                    className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${dev.color} opacity-10 rounded-bl-3xl`}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Simple Footer */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 w-10 h-10 rounded-2xl flex items-center justify-center mr-4">
                  <span className="text-xl font-bold">📚</span>
                </div>
                <h2 className="text-2xl font-bold">የትምህርት መድረክ</h2>
              </div>
              <p className="text-gray-300 max-w-2xl mx-auto mb-8">
                የኢትዮጵያ ተማሪዎች ለዘመናዊ ትምህርት የሚሄዱበት መድረክ
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="text-center md:text-left">
                <h3 className="font-bold text-lg mb-4 text-yellow-300">አግኙን</h3>
                <p className="text-gray-300">አዲስ አበባ፣ ኢትዮጵያ</p>
                <p className="text-gray-300">info@temsirtplatform.edu.et</p>
                <p className="text-gray-300">+251 911 234 567</p>
              </div>

              <div className="text-center">
                <h3 className="font-bold text-lg mb-4 text-green-300">
                  ለምን እኛ?
                </h3>
                <p className="text-gray-300">ቀላል ትምህርት</p>
                <p className="text-gray-300">አስደሳች ይዘት</p>
                <p className="text-gray-300">ለሁሉም ተደራሽ</p>
              </div>

              <div className="text-center md:text-right">
                <h3 className="font-bold text-lg mb-4 text-blue-300">የሚደገፉ</h3>
                <div className="flex justify-center md:justify-end space-x-4">
                  <span className="bg-gray-700 px-4 py-2 rounded-lg">
                    Evangadi
                  </span>
                  <span className="bg-gray-700 px-4 py-2 rounded-lg">AWS</span>
                  <span className="bg-gray-700 px-4 py-2 rounded-lg">
                    Bedrock
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8 text-center">
              <p className="text-gray-400">
                © {new Date().getFullYear()} የትምህርት መድረክ. ሁሉም መብቶች የተጠበቁ ናቸው.
              </p>
              <p className="text-gray-400 text-sm mt-2">
                ኢትዮጵያውያን ልጆች የተሻለ ትምህርት እንዲያገኙ እየተኩረን ነው።
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;