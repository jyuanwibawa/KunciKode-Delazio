import { Card, CardContent } from './ui/card';
import { Trophy, Zap, Shield, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export function About() {
  const features = [
    {
      icon: Trophy,
      title: "Bahan Berkualitas",
      description: "Menggunakan bahan-bahan segar dan berkualitas tinggi yang dipilih langsung dari supplier terpercaya."
    },
    {
      icon: Zap,
      title: "Resep Rahasia",
      description: "Setiap hidangan dibuat dengan resep rahasia turun temurun yang telah disempurnakan bertahun-tahun."
    },
    {
      icon: Shield,
      title: "Standar Kebersihan",
      description: "Menerapkan standar kebersihan dan keamanan makanan tertinggi untuk kenyamanan Anda."
    },
    {
      icon: Heart,
      title: "Pelayanan Prima",
      description: "Komitmen kami memberikan pengalaman bersantap yang berkesan dan pelayanan terbaik."
    }
  ];

  return (
    <section id="tentang" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-red-500/10 to-purple-500/10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm text-orange-300 rounded-full text-sm font-semibold mb-4 border border-white/20"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            🏆 Premium Experience
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Tentang <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Delizio</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Delizio adalah restoran yang berkomitmen untuk menghadirkan cita rasa istimewa 
            melalui hidangan berkualitas tinggi dan pelayanan terbaik untuk setiap tamu yang datang.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white rounded-full mb-4">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Misi Kami
              </h3>
              <p className="text-gray-600 mb-6">
                Kami percaya bahwa makanan adalah bahasa universal yang menyatukan orang. 
                Melalui kreativitas, kualitas, dan dedikasi, kami ingin menciptakan pengalaman 
                kuliner yang tak terlupakan untuk setiap tamu yang datang.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-bold text-black">10+</div>
                  <div className="text-gray-600">Tahun Pengalaman</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-black">50K+</div>
                  <div className="text-gray-600">Pelanggan Puas</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-black">75+</div>
                  <div className="text-gray-600">Menu Spesial</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-black">5</div>
                  <div className="text-gray-600">Cabang Restaurant</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-600 to-red-700 rounded-xl p-8 text-white">
                <blockquote className="text-xl italic mb-4">
                  "Setiap hidangan yang kami sajikan adalah karya seni yang dibuat dengan 
                  cinta dan dedikasi untuk menciptakan kebahagiaan di setiap gigitan."
                </blockquote>
                <div className="text-sm text-orange-100">
                  - Chef Delizio
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}