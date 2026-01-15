import React from 'react';

const Footer = () => {
  // Developer data
  const developers = [
    { id: 1, name: "በረከት አባተ", role: "Backend Dev" },
    { id: 2, name: "አዲስ ", role: "Integration & UI/UX" },
    { id: 3, name: "አቤኔዘር ዘውገ", role: "Frontend Dev" },
    { id: 4, name: "ሳራ ሀይሉ", role: "DevOps Engineer" },
    { id: 5, name: "ግርማይ ", role: "Documentation" },
    { id: 6, name: "ሰላም ", role: "Content Creator" }
  ];

  // Quick links
  const quickLinks = [
    { id: 1, name: "መግቢያ", href: "#" },
    { id: 2, name: "ትምህርቶች", href: "/chat" },
    { id: 3, name: "ፈተናዎች", href: "/chat" },
    { id: 4, name: "ስለእኛ", href: "/about" }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans pt-12 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-10">
          
          {/* Left Column: Logo */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold">📚</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-100">
                    የትምህርት መድረክ
                  </h2>
                  <p className="text-gray-300 text-sm">ለ5ኛ ክፍል ተማሪዎች</p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 text-center lg:text-left max-w-xs">
              የኢትዮጵያ ተማሪዎች ለዘመናዊ ትምህርት የሚሄዱበት መድረክ። ትምህርትን አስደሳች፣ ቀላል እና ውጤታም እናደርገዋለን።
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-pink-600 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-lg">📷</span>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-blue-400 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-lg">🐦</span>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-red-500 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110">
                <span className="text-lg">▶️</span>
              </a>
            </div>
          </div>
          
          {/* Middle Column: Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-6 text-yellow-300 border-b border-yellow-300/30 pb-2">
              ፈጣን አገናኞች 🔗
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {quickLinks.map((link) => (
                <a 
                  key={link.id} 
                  href={link.href}
                  className="text-gray-300 hover:text-yellow-300 hover:bg-gray-700/50 py-2 px-4 rounded-lg transition-all duration-300 flex items-center group"
                >
                  <span className="mr-2 group-hover:scale-125 transition-transform">→</span>
                  {link.name}
                </a>
              ))}
            </div>
            
            {/* Contact Info */}
            <div className="mt-8 bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <h4 className="font-bold mb-2 text-yellow-200">📞 ያግኙን</h4>
              <p className="text-gray-300">ኢሜይል: info@temsirtplatform.edu.et</p>
              <p className="text-gray-300">ስልክ: +251 911 234 567</p>
              <p className="text-gray-300 text-sm mt-2">ሰኞ-አርብ: 8:30 ጥዋት - 5:30 ማታ</p>
            </div>
          </div>
          
          {/* Right Column: Powered By Section */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-6 text-green-300 border-b border-green-300/30 pb-2">
                የሰሩት 👨‍💻
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {developers.map((dev) => (
                  <div 
                    key={dev.id} 
                    className="bg-gray-800/40 hover:bg-gray-700/60 p-3 rounded-xl border border-gray-700 transition-all duration-300 hover:border-green-400/30"
                  >
                    <p className="font-medium text-white">{dev.name}</p>
                    <p className="text-sm text-green-300">{dev.role}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Tools/Technologies */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-blue-300 border-b border-blue-300/30 pb-2">
                ጥቅም ላይ የዋሉ መሣሪያዎች ⚙️
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/40 p-4 rounded-xl border border-blue-700/50 flex flex-col items-center justify-center hover:border-blue-400 transition-colors">
                  <div className="text-3xl mb-2">🤖</div>
                  <p className="font-bold text-blue-200">Evangadi</p>
                  <p className="text-xs text-gray-300 mt-1 text-center">AI Assistant</p>
                </div>
                
                <div className="bg-gradient-to-br from-orange-900/40 to-orange-800/40 p-4 rounded-xl border border-orange-700/50 flex flex-col items-center justify-center hover:border-orange-400 transition-colors">
                  <div className="text-3xl mb-2">☁️</div>
                  <p className="font-bold text-orange-200">AWS</p>
                  <p className="text-xs text-gray-300 mt-1 text-center">Cloud Services</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/40 p-4 rounded-xl border border-purple-700/50 flex flex-col items-center justify-center hover:border-purple-400 transition-colors">
                  <div className="text-3xl mb-2">🔧</div>
                  <p className="font-bold text-purple-200">Bedrock</p>
                  <p className="text-xs text-gray-300 mt-1 text-center">AI Foundation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>
        
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            <p>© {new Date().getFullYear()} <a style={{"color":"orange"}} href="https://www.evangadi.com/">በኢቫንጋዲ</a> ሁሉም መብቶች የተጠበቁ ናቸው።</p>
            <p className="mt-1">ይህ መድረክ ለኢትዮጵያ ተማሪዎች በልዩ ተሰራ።</p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-yellow-300 text-sm transition-colors">
              የግል መረጃ አሰጣጥ
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow-300 text-sm transition-colors">
              የአጠቃቀም ሁኔታዎች
            </a>
            <a href="#" className="text-gray-400 hover:text-yellow-300 text-sm transition-colors">
              እርዳታ
            </a>
          </div>
        </div>
        
        {/* Back to Top Button */}
        <div className="flex justify-center mt-8">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center"
          >
            <span className="mr-2">⬆️</span>
            ወደ ላይ ተመለስ
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;