import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './HeroVideo.css';

interface HeroVideoProps {
  videoSrc: string;
  posterSrc?: string;
  heading: string;
  subheading: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export default function HeroVideo({
  videoSrc,
  posterSrc,
  heading,
  subheading,
  description,
  primaryCtaText,
  primaryCtaLink,
  secondaryCtaText,
  secondaryCtaLink
}: HeroVideoProps) {
  return (
    <div className="hero-video-container">
      <div className="hero-video-bg">
        <div className="hero-overlay"></div>
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster={posterSrc}
          className="hero-video"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      <div className="hero-content container">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 dangerouslySetInnerHTML={{ __html: heading }} />
          <h2 className="text-gradient-accent">{subheading}</h2>
          <p>{description}</p>
          
          <div className="hero-buttons">
            <Link to={primaryCtaLink} className="btn-primary hero-btn">
              {primaryCtaText}
            </Link>
            {secondaryCtaText && secondaryCtaLink && (
              <Link to={secondaryCtaLink} className="btn-secondary hero-btn">
                {secondaryCtaText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
