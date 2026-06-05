import { Link } from "react-router";
import { motion } from "motion/react";
import { TrendingUp, Apple, Sparkles, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

export function Home() {
  const categories = [
    {
      title: "Go Foods",
      subtitle: "Energy for your day",
      description: "Carbohydrates that fuel your body and keep you moving",
      icon: TrendingUp,
      color: "from-amber-400 to-orange-500",
      path: "/go",
      image: "https://images.unsplash.com/photo-1521986329282-0436c1f1e212?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoZWFsdGh5JTIwZW5lcmd5JTIwZm9vZHMlMjBicmVhZCUyMHJpY2V8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Grow Foods",
      subtitle: "Build and repair",
      description: "Proteins that help your body grow stronger and healthier",
      icon: Apple,
      color: "from-red-400 to-pink-500",
      path: "/grow",
      image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm90ZWluJTIwZm9vZHMlMjBtZWF0JTIwZmlzaCUyMGVnZ3N8ZW58MXx8fHwxNzgwNTc3NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      title: "Glow Foods",
      subtitle: "Shine from within",
      description: "Vitamins and minerals that keep your skin, hair, and body radiant",
      icon: Sparkles,
      color: "from-emerald-400 to-teal-500",
      path: "/glow",
      image: "https://images.unsplash.com/photo-1610348725531-843dff563e2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmcmVzaCUyMGZydWl0cyUyMHZlZ2V0YWJsZXMlMjB2aXRhbWluc3xlbnwxfHx8fDE3ODA1Nzc0MjR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold text-emerald-900 mb-4">
          Welcome to NutriLife
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover the power of balanced nutrition through Go, Grow, and Glow foods.
          Fuel your body, build your strength, and radiate health.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.path}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={category.path}>
                <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="relative h-56 overflow-hidden">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  </div>

                  <div className="p-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br ${category.color} mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      {category.title}
                    </h3>
                    <p className="text-sm text-emerald-600 mb-3">
                      {category.subtitle}
                    </p>
                    <p className="text-gray-600 mb-4">
                      {category.description}
                    </p>

                    <div className="flex items-center text-emerald-600 font-medium group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-center text-white"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Health?</h2>
        <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
          Get personalized nutrition guidance and start your journey to a healthier, more vibrant you.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-white text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors"
        >
          Get Started Today
        </Link>
      </motion.div>
    </div>
  );
}
