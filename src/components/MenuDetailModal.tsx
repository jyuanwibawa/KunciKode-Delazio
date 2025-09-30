import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Star, Clock, Users, ChefHat } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuItem {
  id: number;
  name: string;
  description?: string;
  image: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: string;
  isNew: boolean;
}

interface MenuDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItem: MenuItem | null;
}

export function MenuDetailModal({ isOpen, onClose, menuItem }: MenuDetailModalProps) {
  if (!menuItem) return null;

  const menuDetails = {
    1: {
      description: "Burger premium dengan daging sapi angus pilihan, sayuran segar, dan saus special house blend. Disajikan dengan kentang goreng renyah.",
      ingredients: ["Daging Sapi Angus", "Roti Brioche", "Keju Cheddar", "Selada", "Tomat", "Saus Special"],
      cookingTime: "15-20 menit",
      servingSize: "1 porsi",
      calories: "650 kal",
      allergens: ["Gluten", "Susu", "Telur"]
    },
    2: {
      description: "Smoothie segar dengan campuran buah-buahan tropis pilihan, yogurt alami, dan madu murni. Kaya vitamin dan antioksidan.",
      ingredients: ["Mangga", "Nanas", "Pisang", "Yogurt Alami", "Madu", "Es Batu"],
      cookingTime: "5 menit",
      servingSize: "1 gelas (400ml)",
      calories: "280 kal",
      allergens: ["Susu"]
    },
    3: {
      description: "Pasta carbonara autentik dengan saus krim lembut, bacon crispy, dan keju parmesan fresh. Resep tradisional Italia.",
      ingredients: ["Pasta Fettuccine", "Bacon", "Telur", "Krim", "Keju Parmesan", "Bawang Putih"],
      cookingTime: "18-22 menit",
      servingSize: "1 porsi",
      calories: "720 kal",
      allergens: ["Gluten", "Susu", "Telur"]
    },
    4: {
      description: "Kue coklat premium dengan lapisan chocolate ganache yang lembut dan rich. Disajikan dengan vanilla ice cream.",
      ingredients: ["Dark Chocolate", "Butter", "Telur", "Gula", "Tepung", "Vanilla Ice Cream"],
      cookingTime: "10 menit",
      servingSize: "1 slice",
      calories: "420 kal",
      allergens: ["Gluten", "Susu", "Telur"]
    }
  };

  const details = menuDetails[menuItem.id as keyof typeof menuDetails];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto p-0 border-0 glass-morphism">
        <div className="sticky top-0 z-10 glass-morphism border-b border-white/20 px-6 py-4">
          <DialogHeader className="space-y-0">
            <DialogTitle className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">{menuItem.name}</DialogTitle>
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-slate-700">{menuItem.rating}</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-gray-600">{menuItem.reviews} reviews</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl md:text-3xl font-bold text-slate-900">{menuItem.price}</span>
                {menuItem.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">{menuItem.originalPrice}</span>
                )}
              </div>
            </div>
          </DialogHeader>
        </div>
        
        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Section */}
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <ImageWithFallback
                  src={menuItem.image}
                  alt={menuItem.name}
                  className="w-full h-64 md:h-80 lg:h-96 object-cover transition-transform duration-500 hover:scale-105"
                />
                {menuItem.isNew && (
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 text-sm font-medium shadow-lg">
                    ✨ BARU
                  </Badge>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </div>
              
              {/* Quick Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-2xl border border-orange-200/50">
                  <div className="p-2 bg-orange-500 rounded-xl">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-orange-700 uppercase tracking-wide">Waktu Masak</div>
                    <div className="text-sm font-semibold text-slate-700">{details?.cookingTime}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-2xl border border-blue-200/50">
                  <div className="p-2 bg-blue-500 rounded-xl">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-blue-700 uppercase tracking-wide">Porsi</div>
                    <div className="text-sm font-semibold text-slate-700">{details?.servingSize}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl border border-green-200/50">
                  <div className="p-2 bg-green-500 rounded-xl">
                    <ChefHat className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-green-700 uppercase tracking-wide">Kalori</div>
                    <div className="text-sm font-semibold text-slate-700">{details?.calories}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-8">
              {/* Description */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-slate-800">Deskripsi</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-base pl-4">{details?.description}</p>
              </div>

              {/* Ingredients */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-green-400 to-green-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-slate-800">Bahan Utama</h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pl-4">
                  {details?.ingredients.map((ingredient, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200/50">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium text-slate-700">{ingredient}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Allergens */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-1 h-6 bg-gradient-to-b from-red-400 to-red-600 rounded-full"></div>
                  <h3 className="text-xl font-bold text-slate-800">Informasi Alergen</h3>
                </div>
                <div className="flex flex-wrap gap-3 pl-4">
                  {details?.allergens.map((allergen, index) => (
                    <Badge key={index} className="bg-red-100 text-red-700 hover:bg-red-200 border border-red-200 px-3 py-1 text-sm font-medium">
                      ⚠️ {allergen}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="sticky bottom-0 z-10 bg-gradient-to-t from-white via-white to-transparent pt-6 pb-2">
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 btn-gradient text-white border-0 rounded-2xl py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                🛒 Pesan Sekarang
              </Button>
              <Button variant="outline" className="sm:w-auto px-8 rounded-2xl py-4 border-2 border-slate-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-300">
                ❤️ Favorit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}