import React from "react";
import { Link } from "react-router-dom"; // <-- import Link

const DetailSection = () => {
  // Data for the stats boxes
  const statsData = [
    {
      id: 1,
      title: "ጠቅላላ ተማሪዎች",
      value: "10+",
      description: "ከኢትዮጵያ ዙሪያ",
      icon: "👨‍🎓",
      color: "bg-blue-100 border-blue-200",
    },
    {
      id: 2,
      title: "የደረጃ አሰጣጥ",
      value: "4.3",
      description: "ከ5 ኮከብ",
      icon: "⭐",
      color: "bg-yellow-100 border-yellow-200",
    },
    {
      id: 3,
      title: "የትምህርት ቤቶች",
      value: "2+",
      description: "የተቀናጀ",
      icon: "🏫",
      color: "bg-green-100 border-green-200",
    },
    {
      id: 4,
      title: "አስተውሎት",
      value: "63%",
      description: "የተመለሱ",
      icon: "📈",
      color: "bg-purple-100 border-purple-200",
    },
  ];

  return (
    <div className="font-sans bg-gradient-to-b from-white to-gray-50 py-10 px-4 md:px-8">
      {/* Stats Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          የእኛ አስደናቂ ቁጥሮች 📊
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className={`${stat.color} border-2 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1`}
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-4">{stat.icon}</span>
                <h3 className="text-xl font-bold text-gray-800">
                  {stat.title}
                </h3>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </p>
                <p className="text-gray-600">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* About Us Section */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-yellow-100">
          <div className="md:flex">
            {/* Text Content */}
            <div className="md:w-1/2 p-8 md:p-12">
              <div className="mb-6">
                <span className="inline-block bg-yellow-100 text-yellow-800 text-sm font-semibold px-4 py-2 rounded-full mb-4">
                  ስለእኛ
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  የኛ ታሪክ እና ተልዕኮ 📚
                </h2>
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  እኛ ለኢትዮጵያ የ5ኛ ክፍል ተማሪዎች የከበዷቸውን የሂሳብ ቻሌንጆች ደረጃ በደረጃ የሚያስረዳ
                  መሳርያ የሰራን የAWS 2025 ተማሪዎች ነን። የእኛ አላማ ትምህርትን አስደሳች፣ ቀላል እና
                  ውጤታም ማድረግ ነው።
                </p>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                  ከፍተኛ ጥራት ያላቸው ትምህርታዊ ይዘቶች፣ መስመር ላይ ፈተናዎች እና አስደሳች የትምህርት
                  ጨዋታዎችን እናቀርባለን። ልጆች እንዲደሰቱ በማድረግ ይማራሉ።
                </p>
              </div>

              {/* ✅ Updated button to navigate to About page */}
              <Link
                to="/about"
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold text-lg py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <span>ስለእኛ ይወቁ</span>
                <span className="ml-3 text-xl">→</span>
              </Link>

              <div className="mt-10 flex flex-wrap gap-4">
                <div className="flex items-center bg-blue-50 px-4 py-3 rounded-xl">
                  <span className="text-2xl mr-3">✅</span>
                  <span className="text-gray-800">ቀላል አጠቃቀም</span>
                </div>
                <div className="flex items-center bg-pink-50 px-4 py-3 rounded-xl">
                  <span className="text-2xl mr-3">🎮</span>
                  <span className="text-gray-800">አዝናኝና ዘመናዊ</span>
                </div>
                <div className="flex items-center bg-purple-50 px-4 py-3 rounded-xl">
                  <span className="text-2xl mr-3">📱</span>
                  <span className="text-gray-800">በሁሉም መተግበሪያ</span>
                </div>
              </div>
            </div>

            {/* Image/Illustration Section */}
            <div className="md:w-1/2 bg-gradient-to-br from-yellow-50 to-green-50 flex items-center justify-center p-8">
              <div className="relative w-full h-full max-w-lg mx-auto">
                {/* Decorative elements */}
                <div className="absolute top-4 left-4 w-24 h-24 bg-yellow-200 rounded-full opacity-30"></div>
                <div className="absolute bottom-8 right-8 w-32 h-32 bg-green-200 rounded-full opacity-30"></div>

                {/* Main illustration/content */}
                <div className="relative bg-white rounded-2xl shadow-2xl p-8 border-2 border-yellow-100">
                  <div className="flex justify-center mb-6">
                    <div className="text-6xl">📚</div>
                  </div>
                  <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
                    ለ5ኛ ክፍል ተማሪዎች
                  </h3>
                  <p className="text-gray-700 text-center mb-6">
                    የአማርኛ፣ እንግሊዝኛ፣ ሒሳብ እና ሳይንስ ትምህርቶች
                  </p>

                  <div className="grid grid-cols-2 gap-4 mt-8">
                    <div className="bg-blue-50 p-4 rounded-xl text-center">
                      <div className="text-2xl mb-2">🎯</div>
                      <p className="font-semibold text-gray-800">ቀላል መረዳት</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl text-center">
                      <div className="text-2xl mb-2">🏆</div>
                      <p className="font-semibold text-gray-800">ሽልማቶች</p>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-2 -right-2 bg-red-100 text-red-800 font-bold py-2 px-4 rounded-xl shadow-lg">
                  አዲስ!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Section for Grade 5 Students */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 border-2 border-blue-100">
          <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
            ለ5ኛ ክፍል ተማሪዎች የተጠናቀቁ ይዘቶች ✨
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
              <div className="text-4xl mb-2">📖</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                የትምህርት መጽሐፍት
              </h4>
              <p className="text-gray-700">በእይታ እና በድምጽ የተሟሉ የትምህርት መጽሐፍት</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100">
              <div className="text-4xl mb-2">🎬</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                የድምፅ ትምህርቶች
              </h4>
              <p className="text-gray-700">ማየት እና መስማት በሚችሉ ቀላል የድምፅ ትምህርቶች</p>
            </div>
{/* 
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-yellow-100">
              <div className="text-4xl mb-4">🧩</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                የትምህርት ጨዋታዎች
              </h4>
              <p className="text-gray-700">በማስታወስ እና በመማር የሚረዱ አስደሳች ጨዋታዎች</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailSection;
