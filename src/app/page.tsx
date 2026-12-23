"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FoodSlideshow from "@/components/FoodSlideshow";
import About from "@/components/About";
import Menu from "@/components/Menu";
import FeaturedDishes from "@/components/FeaturedDishes";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import OrderModal from "@/components/OrderModal";
import { type MenuCategory } from "@/data/menu";
import { initSectionReveals } from "@/lib/animations";

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize GSAP scroll-triggered reveals & subtle image parallax
  useEffect(() => {
    const cleanup = initSectionReveals(mainRef.current);
    return cleanup;
  }, []);

  // Subtle vertical gold scroll progress bar inspired by editorial hospitality UX
  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return setScrollProgress(0);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleExploreCategory = (category: MenuCategory) => {
    setActiveCategory(category);
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const openOrderModal = (dishName: string | null = null) => {
    setSelectedDish(dishName);
    setOrderOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#10100F] text-[#F8F2E9]">
        {/* Subtle vertical right-edge gold scroll indicator */}
        <div
          aria-hidden="true"
          className="hidden md:block fixed right-0 top-0 bottom-0 w-[2px] z-40 pointer-events-none bg-[#F8F2E9]/[0.05]"
        >
          <div
            className="w-full bg-gradient-to-b from-[#D97724] to-[#D6A34D] transition-transform duration-150 origin-top"
            style={{
              height: "100%",
              transform: `scaleY(${scrollProgress})`,
            }}
          />
        </div>

        <Navbar onOrderClick={() => openOrderModal(null)} />

        <main ref={mainRef}>
          <Hero onOrderClick={() => openOrderModal(null)} />
          <FoodSlideshow onExploreCategory={handleExploreCategory} />
          <About />
          <Menu
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onInquireDish={(name) => openOrderModal(name)}
          />
          <FeaturedDishes onExploreCategory={handleExploreCategory} />
          <Gallery />
          <Testimonials />
          <Contact onOrderClick={() => openOrderModal(null)} />
        </main>

        <Footer />

        <OrderModal
          open={orderOpen}
          onClose={() => setOrderOpen(false)}
          initialDishName={selectedDish}
        />
      </div>
    </MotionConfig>
  );
}
