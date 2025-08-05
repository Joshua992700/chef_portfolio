"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Cake, 
  UtensilsCrossed, 
  GraduationCap, 
  BookOpen, 
  Camera, 
  Users 
} from "lucide-react";

const services = [
  {
    icon: <Cake className="h-10 w-10" />,
    title: "Custom Desserts",
    description: "Bespoke celebration cakes and Indian sweets designed for your special occasions, from weddings to festivals."
  },
  {
    icon: <UtensilsCrossed className="h-10 w-10" />,
    title: "Event Catering",
    description: "Complete dessert tables featuring a mix of traditional Indian sweets and fusion pastries for all your events."
  },
  {
    icon: <BookOpen className="h-10 w-10" />,
    title: "Recipe Development",
    description: "Custom recipe creation for restaurants and food businesses looking to add Indian-inspired desserts to their menu."
  },
  {
    icon: <Camera className="h-10 w-10" />,
    title: "Food Styling",
    description: "Professional styling services for food photography, making your culinary creations look as good as they taste."
  }
];

export default function Services() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services Offered</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional pastry services tailored to your needs and occasions.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
                transition: { duration: 0.2 }
              }}
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-primary/10 text-primary">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}