import { motion } from "motion/react";
import { Sparkles, Sun, Shield } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function GlowFoods() {
  const foods = [
    {
      name: "Citrus Fruits",
      benefits: ["Vitamin C rich", "Boosts immunity", "Antioxidants"],
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0cyUyMHZlZ2V0YWJsZXMlMjB2aXRhbWluc3xlbnwxfHx8fDE3ODA1Nzc0MjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Fresh Vegetables",
      benefits: ["Mineral-rich", "Fiber content", "Low calorie"],
      image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxmcmVzaCUyMGZydWl0cyUyMHZlZ2V0YWJsZXMlMjB2aXRhbWluc3xlbnwxfHx8fDE3ODA1Nzc0MjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Colorful Produce",
      benefits: ["Phytonutrients", "Skin health", "Eye health"],
      image: "https://images.unsplash.com/photo-1590779033100-9f60a05a013d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxmcmVzaCUyMGZydWl0cyUyMHZlZ2V0YWJsZXMlMjB2aXRhbWluc3xlbnwxfHx8fDE3ODA1Nzc0MjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Glow Foods</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Glow foods are regulating foods rich in vitamins and minerals. They keep your skin glowing, eyes bright, and immune system strong.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8"
        >
          <Sun className="w-12 h-12 text-emerald-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Why Glow Foods Matter</h2>
          <p className="text-gray-700 leading-relaxed">
            Vitamins and minerals are essential micronutrients that regulate countless processes in your body. Glow foods help your body function optimally, protect against disease, and maintain healthy skin, hair, and nails. They're the secret to that natural, healthy glow.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8"
        >
          <Shield className="w-12 h-12 text-emerald-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Key Benefits</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-emerald-600 mr-2">•</span>
              <span>Enhances skin, hair, and nail health</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-600 mr-2">•</span>
              <span>Boosts immune system function</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-600 mr-2">•</span>
              <span>Protects cells from damage</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-600 mr-2">•</span>
              <span>Supports healthy vision and organ function</span>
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
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2" />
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
