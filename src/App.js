import { motion } from "framer-motion";
import { Trophy, Youtube, Instagram, ArrowLeft } from "lucide-react";
import { useState } from "react";
import logoImage from "./assets/logo.png";

/* =========================
   SOCIAL MEDIA PAGE
========================= */
function SocialMediaPage({ onBack }) {
  const socials = [
    {
      icon: Instagram,
      title: "TEAM RUIN",
      link: "https://www.instagram.com/team_ruin_",
    },
    {
      icon: Instagram,
      title: "RUIN AZHAR",
      link: "https://www.instagram.com/tr_.azhar",
    },
    {
      icon: Youtube,
      title: "YT CHANNEL",
      link: "https://youtube.com/@team_ruin",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black px-6 py-20"
    >
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-orange-400 font-bold mb-12"
      >
        <ArrowLeft /> BACK
      </button>

      <h1 className="text-center text-4xl font-black text-orange-400 mb-16">
        Social Media Links
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {socials.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-orange-500/30 rounded-xl p-8 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-6 bg-orange-600 rounded-xl flex items-center justify-center">
              <item.icon className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-2xl font-black text-orange-400 mb-6">
              {item.title}
            </h2>

            <button
              onClick={() => window.open(item.link, "_blank")}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-bold"
            >
              CLICK HERE
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

/* =========================
   LOGO SECTION
========================= */
function LogoSection({ onNavigateToSocial }) {
  const features = [
    {
      icon: Trophy,
      title: "SCRIMS & TOURNAMENT",
      description: "Compete in official tournaments with verified team status",
      link: "https://chat.whatsapp.com/KoOQwQeJ9eN5YeqBNAJTqQ",
    },
    {
      icon: Youtube,
      title: "YouTube / Instagram Bios",
      description: "Professional branding across social media platforms",
      navigate: true,
    },
  ];

  const handleClick = (item) => {
    if (item.navigate) onNavigateToSocial();
    if (item.link) window.open(item.link, "_blank");
  };

  return (
    <section className="min-h-screen py-20 px-6 bg-gradient-to-br from-black via-gray-900 to-orange-950">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-orange-500">
            <img
              src={logoImage}
              alt="Team Ruin"
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-5xl font-black text-orange-400 mt-6">
            TEAM RUIN
          </h2>
          <p className="text-orange-300 mt-2">
            Premium Esports Organization
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              onClick={() => handleClick(item)}
              className="cursor-pointer bg-black border border-orange-500/30 rounded-xl p-8"
            >
              <div className="flex gap-5">
                <item.icon className="w-10 h-10 text-orange-400" />
                <div>
                  <h3 className="text-2xl font-black text-orange-400">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-16">
          <motion.button
            onClick={() =>
              window.open(
                "https://chat.whatsapp.com/BqLWITbpH3fBwssAUf8rij",
                "_blank"
              )
            }
            whileHover={{ scale: 1.05 }}
            className="px-12 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-black text-xl"
          >
            JOIN THE SQUAD
          </motion.button>
        </div>

      </div>
    </section>
  );
}

/* =========================
   APP ROOT
========================= */
export default function App() {
  const [openSocial, setOpenSocial] = useState(false);

  return (
    <div className="min-h-screen">
      {openSocial ? (
        <SocialMediaPage onBack={() => setOpenSocial(false)} />
      ) : (
        <LogoSection onNavigateToSocial={() => setOpenSocial(true)} />
      )}
    </div>
  );
}
