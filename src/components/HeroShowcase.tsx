import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IndustrialHeroArmScene } from './Industrial3DScenes';
import './HeroShowcase.css';

export default function HeroShowcase() {
  return (
    <section className="ind-hero">
      {/* Subtle Blueprint Hairline Grid */}
      <div className="ind-hero-grid-bg" aria-hidden="true" />

      {/* Full-bleed Interactive 3D Robotic Gripper Arm */}
      <div className="ind-hero-3d-layer">
        <IndustrialHeroArmScene />
      </div>

      {/* Foreground Content */}
      <div className="ind-hero-inner container">
        <motion.div
          className="ind-hero-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="ind-hero-title">
            ENGINEERED<br />
            FOR EXCELLENCE
          </h1>

          <div className="ind-hero-meta-block">
            <div className="ind-hero-estd">
              <span className="ind-orange-dot" />
              <span>AIROBOSKILLS</span>
            </div>
            <p className="ind-hero-desc">
              Commercial publisher of smart AI, robotics, drones, and IoT books, guides, and learning kits built for modern creators.
            </p>
            <Link to="/programs" className="btn-ind">
              <span>Discover Innovation</span>
              <span className="btn-ind-sq">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Right Floating Manifesto Preview Card */}
        <motion.div
          className="ind-hero-manifesto-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          <div className="manifesto-img-wrap">
            <img src="/robot-head.jpg" alt="AIROBOSKILLS manifesto preview" />
          </div>
          <div className="manifesto-body">
            <span className="manifesto-dot" />
            <strong>TECH MANIFESTO</strong>
            <small>150+ Published Titles</small>
          </div>
        </motion.div>
      </div>

      {/* Bottom Technical Coordinate Strip */}
      <div className="ind-hero-bottom container">
        <span className="ind-hero-scroll">↓ Click to pick up • Move cursor • Click again to drop</span>
        <span className="ind-hero-coords">AI / ROBOTICS / IOT / DRONES</span>
      </div>
    </section>
  );
}
