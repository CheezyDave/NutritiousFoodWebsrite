import { motion } from "motion/react";
import { Apple, Dumbbell, Heart } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function GrowFoods() {
  const foods = [
    {
      name: "Fish & Seafood",
      benefits: ["Omega-3 rich", "Lean protein", "Heart healthy"],
      image: "https://images.unsplash.com/photo-1634932515818-7f9292c4e149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm90ZWluJTIwZm9vZHMlMjBtZWF0JTIwZmlzaCUyMGVnZ3N8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Eggs",
      benefits: ["Complete protein", "Vitamin-rich", "Versatile"],
      image: "https://images.unsplash.com/photo-1621800972108-da83d459ae5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwcm90ZWluJTIwZm9vZHMlMjBtZWF0JTIwZmlzaCUyMGVnZ3N8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Lean Meats",
      benefits: ["High protein", "Iron-rich", "Muscle building"],
      image: "https://images.unsplash.com/photo-1685079258536-06d8253e862c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxwcm90ZWluJTIwZm9vZHMlMjBtZWF0JTIwZmlzaCUyMGVnZ3N8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-pink-500 mb-4">
          <Apple className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Grow Foods</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Grow foods are body-building foods rich in protein. They help repair tissues, build muscles, and strengthen bones, essential for growth and development.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8"
        >
          <Dumbbell className="w-12 h-12 text-red-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Why Grow Foods Matter</h2>
          <p className="text-gray-700 leading-relaxed">
            Protein is the building block of life. Grow foods contain essential amino acids that your body uses to build and repair muscles, organs, skin, hair, and nails. They're crucial for children's growth and for maintaining strong, healthy bodies at any age.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-8"
        >
          <Heart className="w-12 h-12 text-red-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Key Benefits</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Builds and repairs muscles and tissues</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Strengthens bones and immune system</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Supports healthy growth in children</span>
            </li>
            <li className="flex items-start">
              <span className="text-red-600 mr-2">•</span>
              <span>Helps maintain healthy body weight</span>
            </li>
          </ul>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {foods.map((food, index) => (
          <motion.div
            key={food.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          >
            <div className="h-48 overflow-hidden">
              <ImageWithFallback
                src={food.image}
                alt={food.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{food.name}</h3>
              <ul className="space-y-1">
                {food.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center text-sm text-gray-600">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
