import { motion } from "motion/react";
import { TrendingUp, Zap, Battery } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function GoFoods() {
  const foods = [
    {
      name: "Rice & Grains",
      benefits: ["Quick energy source", "Easy to digest", "Versatile"],
      image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZW5lcmd5JTIwZm9vZHMlMjBicmVhZCUyMHJpY2V8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Whole Wheat Bread",
      benefits: ["Fiber-rich", "Sustained energy", "Heart healthy"],
      image: "https://images.unsplash.com/photo-1521986329282-0436c1f1e212?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoZWFsdGh5JTIwZW5lcmd5JTIwZm9vZHMlMjBicmVhZCUyMHJpY2V8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Sweet Potatoes",
      benefits: ["Complex carbs", "Nutrient-dense", "Long-lasting energy"],
      image: "https://images.unsplash.com/photo-1587306434008-32f6ce0ea548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxoZWFsdGh5JTIwZW5lcmd5JTIwZm9vZHMlMjBicmVhZCUyMHJpY2V8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 mb-4">
          <TrendingUp className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Go Foods</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Go foods are energy-giving foods rich in carbohydrates. They provide the fuel your body needs for daily activities, exercise, and brain function.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8"
        >
          <Zap className="w-12 h-12 text-amber-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Why Go Foods Matter</h2>
          <p className="text-gray-700 leading-relaxed">
            Carbohydrates are your body's preferred source of energy. Go foods break down into glucose, which powers everything from your muscles during exercise to your brain while you think and learn. Without adequate go foods, you may feel tired, sluggish, and unable to concentrate.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8"
        >
          <Battery className="w-12 h-12 text-amber-600 mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-3">Key Benefits</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">•</span>
              <span>Provides immediate and sustained energy</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">•</span>
              <span>Supports brain function and concentration</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">•</span>
              <span>Fuels physical activity and exercise</span>
            </li>
            <li className="flex items-start">
              <span className="text-amber-600 mr-2">•</span>
              <span>Helps maintain healthy metabolism</span>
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
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2" />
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
