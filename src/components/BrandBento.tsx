import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Smartphone, Layers, Palette, Type, Image as ImageIcon } from 'lucide-react';
import { useTheme, ThemeId } from '../context/ThemeContext';
import AiroboLogo, { AiroboIcon } from './AiroboLogo';
import './BrandBento.css';

export default function BrandBento() {
  const { currentTheme, setTheme, currentBg, setBg } = useTheme();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const colors: { id: ThemeId; name: string; hex: string; textDark: boolean }[] = [
    { id: 'sea-green', name: 'Sky Blue', hex: '#007AD9', textDark: false },
    { id: 'cream', name: 'Electric Lime', hex: '#DCFF50', textDark: true },
    { id: 'onyx', name: 'Obsidian', hex: '#0B0D0F', textDark: false },
    { id: 'spicy-paprika', name: 'Azure Pulse', hex: '#0A95F5', textDark: false },
  ];

  const handleSelectColor = (themeId: ThemeId, hex: string, name: string) => {
    setTheme(themeId);
    navigator.clipboard?.writeText(hex);
    setCopiedHex(hex);
    setToastMessage(`Theme changed to "${name}" & hex copied!`);
    setTimeout(() => {
      setCopiedHex(null);
      setToastMessage(null);
    }, 2800);
  };

  return (
    <section className="brand-bento-section section-padding">
      <div className="container">
        <div className="bento-header text-center mb-12">
          <span className="bento-badge">AIROBOSKILLS DESIGN &amp; IDENTITY</span>
          <h2 className="section-title mt-4">
            Engineered with <span className="text-muted-soft">purpose &amp; harmony.</span>
          </h2>
          <p className="section-description mx-auto mt-4">
            Designed for clarity, technical depth, and inspiring the next generation of AI and robotics innovators.
          </p>
        </div>

        <div className="brand-bento-grid">
          {/* 1. Mobile App Preview Card */}
          <motion.div
            className="bento-card mobile-preview-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <div className="phone-mockup-frame">
              <div className="phone-speaker-notch"></div>
              <div className="phone-screen-content">
                <div className="phone-header-row">
                  <div className="phone-avatar">
                    <AiroboIcon size={44} variant="green" />
                  </div>
                  <div className="phone-handle-info">
                    <div className="phone-username">airoboskills</div>
                    <div className="phone-stat-pill">
                      <strong>75</strong> posts
                    </div>
                  </div>
                </div>

                <div className="phone-bio-content">
                  <p className="phone-tagline">Innovative AI &amp; Robotics Learning for Better Futures</p>
                  <a
                    href="https://www.airoboskills.com"
                    target="_blank"
                    rel="noreferrer"
                    className="phone-link"
                  >
                    www.airoboskills.com
                  </a>
                </div>

                <div className="phone-action-row">
                  <button className="phone-btn primary">Follow</button>
                  <button className="phone-btn secondary">Message</button>
                </div>

                <div className="phone-grid-preview">
                  <div className="phone-grid-tile rover-tile"></div>
                  <div className="phone-grid-tile crop-tile"></div>
                  <div className="phone-grid-tile sensor-tile"></div>
                </div>
              </div>
            </div>
            <div className="card-caption">
              <Smartphone size={15} />
              <span>Mobile Experience &amp; Community</span>
            </div>
          </motion.div>

          {/* 2. Sky Blue Brand Showcase Card */}
          <motion.div
            className="bento-card brand-contour-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <div className="contour-waves-bg">
              <div className="wave-ring wave-1"></div>
              <div className="wave-ring wave-2"></div>
              <div className="wave-ring wave-3"></div>
              <div className="wave-ring wave-4"></div>
            </div>

            <div className="contour-card-content">
              <AiroboLogo size="lg" textColor="#FFFFFF" variant="white" />
              <div className="contour-tagline-sub">
                Comprehensive AI, Robotics &amp; STEM Education Framework
              </div>
              <div className="contour-specs-badge">
                <span className="spec-indicator"></span>
                <span>STEM Certified • K-12 &amp; Higher Ed</span>
              </div>
            </div>

            <div className="card-caption">
              <Layers size={15} />
              <span>Cybernetic Contours &amp; AI Architecture</span>
            </div>
          </motion.div>

          {/* 3. Circular Sticker Badge */}
          <motion.div
            className="bento-card sticker-showcase-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <div className="sticker-wrapper">
              <div className="sticker-peel-container">
                <div className="peel-corner"></div>
                <div className="circular-sticker">
                  <div className="sticker-outer-ring">
                    <svg viewBox="0 0 200 200" className="circular-text-svg">
                      <path
                        id="stickerTextPath"
                        d="M 100, 100 m -72, 0 a 72,72 0 1,1 144,0 a 72,72 0 1,1 -144,0"
                        fill="none"
                      />
                      <text className="sticker-text">
                        <textPath href="#stickerTextPath" startOffset="0%">
                          AIROBOSKILLS • ROBOTICS &amp; AI EDUCATION •
                        </textPath>
                      </text>
                    </svg>

                    <div className="sticker-center-logo">
                      <AiroboIcon size={50} variant="green" />
                    </div>

                    <div className="sticker-dot dot-left"></div>
                    <div className="sticker-dot dot-right"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-caption">
              <Sparkles size={15} />
              <span>Official Hardware &amp; Kit Seal</span>
            </div>
          </motion.div>

          {/* 4. Typefaces Card */}
          <motion.div
            className="bento-card typography-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <div className="typography-card-header">
              <span className="card-sub-label">Typefaces</span>
              <Type size={18} color="var(--brand-blue)" />
            </div>

            <div className="typeface-specimen">
              <div className="typeface-name">Plus Jakarta Sans</div>
              <div className="typeface-styles">
                <span className="style-item">Regular</span>
                <span className="style-item medium">Medium</span>
                <span className="style-item bold">Bold</span>
              </div>
              <p className="typeface-sample">
                “AI Powered Robotics Education for future engineers.”
              </p>
            </div>

            <div className="typeface-divider"></div>

            <div className="typeface-specimen">
              <div className="typeface-name">DM Sans</div>
              <div className="typeface-styles">
                <span className="style-item">Regular</span>
                <span className="style-item medium">Medium</span>
                <span className="style-item bold">Bold</span>
              </div>
              <p className="typeface-sample">
                Engineered for optimal readability across interactive learning modules, coding sandboxes, and lab workbooks.
              </p>
            </div>
          </motion.div>

          {/* 5. Colors Palette Card */}
          <motion.div
            className="bento-card colors-palette-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
          >
            <div className="colors-card-header">
              <span className="card-sub-label">Theme &amp; Brand Colors</span>
              <Palette size={18} color="var(--brand-blue)" />
            </div>

            {toastMessage && (
              <div className="theme-toast">
                <Sparkles size={14} color="var(--brand-blue)" />
                <span>{toastMessage}</span>
              </div>
            )}

            <div className="color-swatches-stack">
              {colors.map((color) => {
                const isActive = currentTheme === color.id;
                return (
                  <div
                    key={color.id}
                    className={`color-swatch-bar ${isActive ? 'is-active' : ''}`}
                    style={{
                      backgroundColor: color.hex,
                      color: color.textDark ? '#0B0D0F' : '#FFFFFF'
                    }}
                    onClick={() => handleSelectColor(color.id, color.hex, color.name)}
                    title={`Click to set website theme to ${color.name} and copy ${color.hex}`}
                  >
                    <div className="swatch-hex">
                      {color.hex}
                      {isActive ? (
                        <span className="active-theme-pill">
                          <Check size={12} strokeWidth={3} /> ACTIVE
                        </span>
                      ) : copiedHex === color.hex ? (
                        <span className="copied-pill">
                          <Check size={12} /> Copied
                        </span>
                      ) : null}
                    </div>
                    <div className="swatch-name">{color.name}</div>
                  </div>
                );
              })}
            </div>

            <div className="palette-note">
              Click any color swatch above to transform the entire website accent color and copy its hex token.
            </div>

            <div className="bento-bg-selector">
              <div className="bento-bg-header">
                <span className="bento-bg-label">Website Lab Preset</span>
                <span className="card-sub-label" style={{ fontSize: '0.7rem' }}>Live Preview</span>
              </div>
              <div className="bento-bg-options">
                <button
                  type="button"
                  className={`bento-bg-btn ${currentBg === 'network' ? 'active' : ''}`}
                  onClick={() => {
                    setBg('network');
                    setToastMessage('Preset changed to AI Neural Network!');
                    setTimeout(() => setToastMessage(null), 2500);
                  }}
                >
                  <ImageIcon size={15} />
                  <span>AI Network</span>
                  {currentBg === 'network' && <Check size={13} style={{ marginLeft: 'auto' }} />}
                </button>
                <button
                  type="button"
                  className={`bento-bg-btn ${currentBg === 'lab' ? 'active' : ''}`}
                  onClick={() => {
                    setBg('lab');
                    setToastMessage('Preset changed to Robotics Lab!');
                    setTimeout(() => setToastMessage(null), 2500);
                  }}
                >
                  <ImageIcon size={15} />
                  <span>Robotics Lab</span>
                  {currentBg === 'lab' && <Check size={13} style={{ marginLeft: 'auto' }} />}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
