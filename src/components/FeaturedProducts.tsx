import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MenuDetailModal } from './MenuDetailModal';
import { motion } from 'motion/react';

export function FeaturedProducts() {
  const [selectedMenuItem, setSelectedMenuItem] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (product: any) => {
    setSelectedMenuItem(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMenuItem(null);
  };

  const products = [
    {
      id: 1,
      name: "Burger Delizio Special",
      price: "Rp 89,000",
      originalPrice: "Rp 99,000",
      image: "https://images.unsplash.com/photo-1656439659132-24c68e36b553?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwZm9vZHxlbnwxfHx8fDE3NTkxOTQzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.8,
      reviews: 324,
      isNew: false
    },
    {
      id: 2,
      name: "Fresh Berry Smoothie",
      price: "Rp 45,000",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1724155331840-263a0454d8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGRyaW5rcyUyMGJldmVyYWdlcyUyMGNvY2t0YWlsc3xlbnwxfHx8fDE3NTkyMzE4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.5,
      reviews: 156,
      isNew: true
    },
    {
      id: 3,
      name: "Pasta Carbonara",
      price: "Rp 75,000",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1749169337822-d875fd6f4c9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGl0YWxpYW4lMjBmb29kfGVufDF8fHx8MTc1OTIyODU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.9,
      reviews: 89,
      isNew: false
    },
    {
      id: 4,
      name: "Chocolate Cake",
      price: "Rp 55,000",
      originalPrice: "Rp 65,000",
      image: "https://images.unsplash.com/photo-1630534375958-074cdc332d6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMHN3ZWV0fGVufDF8fHx8MTc1OTE4Njc2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      rating: 4.7,
      reviews: 203,
      isNew: false
    }
  ];

  return (
    <section id="menu" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 to-white"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-block px-6 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            ⭐ Favorit Pelanggan
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Menu <span className="text-gradient">Unggulan</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Hidangan dan minuman terpopuler yang dibuat dengan resep special dan bahan-bahan berkualitas tinggi
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group cursor-pointer floating-card border-0 overflow-hidden hover:scale-105 transition-all duration-500">
              <CardContent className="p-0">
                <div className="relative">
                  {product.isNew && (
                    <div className="absolute top-3 left-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10 shadow-lg">
                      ✨ BARU
                    </div>
                  )}
                  <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">{product.name}</h3>
                  
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm text-slate-600 font-medium">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-slate-900">
                      {product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-slate-400 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>

                  <Button 
                    className="w-full btn-gradient text-white border-0 rounded-full py-3 font-semibold"
                    onClick={() => handleOpenModal(product)}
                  >
                    Lihat Detail
                  </Button>
                </div>
              </CardContent>
            </Card>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Button size="lg" className="btn-gradient text-white border-0 rounded-full px-12 py-4 text-lg font-semibold">
            Lihat Menu Lengkap
          </Button>
        </motion.div>
      </div>
      
      <MenuDetailModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        menuItem={selectedMenuItem}
      />
    </section>
  );
}