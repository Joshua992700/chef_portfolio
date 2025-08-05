"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";


const pastries = [
  {
    id: 1,
    name: "Rainbow Cake",
    description: "A cake made in color of rainbow used efficient coloring and texturing to the cake.",
    image: "/cakes/signature/rainbow.jpeg", // leave this alone
    details: "Zork is a unique dessert that combines rich chocolate with traditional Indian flavors like cardamom and nuts. The cake is moist and decadent, often layered with a creamy chocolate ganache and garnished with slivers of pistachio or almonds."
  },
  {
    id: 2,
    name: "Coffee Cake",
    description: "A fluffy cake enriched with the robust flavors of local coffee.",
    image: "/cakes/signature/coffee_cake.jpeg", // leave this alone
    details: "Madras Coffee Cake is a delightful treat that incorporates the robust flavors of local coffee. The cake is fluffy and aromatic, often enhanced with a hint of vanilla and topped with a coffee-infused frosting or glaze."
  },
  {
    id: 3,
    name: "Kit Kat Cake",
    description: "A special cake made with layers of Kit Kat bars and chocolate frosting.",
    image: "/cakes/signature/kitkat.jpeg", // leave this alone
    details: "Kit Kat Cake is a delightful dessert that features layers of chocolate cake interspersed with crunchy Kit Kat bars. The cake is frosted with a rich chocolate ganache and garnished with more Kit Kat pieces, making it a favorite among chocolate lovers."
  },
  {
    id: 4,
    name: "Fruit Cake",
    description: "A moist cake made with fresh grated coconut and cream frosting.",
    image: "/cakes/signature/fruit.jpeg", // leave this alone
    details: "Coconut Cake is a moist and flavorful cake made with fresh grated coconut. It is often layered with coconut cream frosting and garnished with toasted coconut flakes, providing a tropical essence that is beloved in Tamil Nadu."
  },
  {
    id: 5,
    name: "Oreo Cake",
    description: "A classic dessert featuring layers of Oreo cookies and creamy frosting.",
    image: "/cakes/signature/Oreo.jpeg", // leave this alone
    details: "Oreo Cake is a delightful dessert that incorporates layers of crushed Oreo cookies into a rich chocolate cake. The cake is frosted with a creamy Oreo buttercream and garnished with more cookie crumbles, making it a favorite among chocolate lovers."
  },
  {
    id: 6,
    name: "Golden Bliss Chocolate Cake",
    description: "A rich cake sweetened with jaggery, offering a deep caramel flavor.",
    image: "/cakes/signature/gold.jpeg", // leave this alone
    details: "Golden Bliss Chocolate Cake is a rich and moist cake sweetened with jaggery instead of refined sugar. It has a deep caramel flavor, often spiced with cardamom and garnished with nuts, making it a wholesome and traditional dessert option."
  }
];

export default function Portfolio() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedPastry, setSelectedPastry] = useState<typeof pastries[0] | null>(null);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Signature Creations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my collection of handcrafted desserts, each one a unique blend of Indian flavors and modern techniques.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pastries.map((pastry, index) => (
            <motion.div
              key={pastry.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <Card className="overflow-hidden h-full bg-card hover:shadow-lg transition-shadow duration-300">
                <div className="relative h-64 w-full">
                  <Image
                    src={pastry.image}
                    alt={pastry.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{pastry.name}</h3>
                  <p className="text-muted-foreground mb-4">{pastry.description}</p>
                  <Button 
                    variant="outline" 
                    onClick={() => setSelectedPastry(pastry)}
                    className="w-full"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedPastry} onOpenChange={(open) => !open && setSelectedPastry(null)}>
        <DialogContent className="sm:max-w-[600px]">
          {selectedPastry && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedPastry.name}</DialogTitle>
                <DialogDescription>
                  {selectedPastry.description}
                </DialogDescription>
              </DialogHeader>
              <div className="relative h-64 w-full my-4 rounded-md overflow-hidden">
                <Image
                  src={selectedPastry.image}
                  alt={selectedPastry.name}
                  fill
                  className="object-cover"
                />
              </div>
              <p className="text-muted-foreground">{selectedPastry.details}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}