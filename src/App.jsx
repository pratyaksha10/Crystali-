import React, { useState, useEffect } from 'react';

const products = [
  { id: 1, name: 'AZURE CRYSTAL', img: '/purseimages/058dc1ef6225712dd52b9eacb74af079.jpg' },
  { id: 2, name: 'LUMINA PEARL', img: '/purseimages/058ebfb45531e3670f335e9af44235c0.jpg' },
  { id: 3, name: 'SERAPHINA GOLD', img: '/purseimages/0a5ff4566899da9f41b2c994a704a053.jpg' },
  { id: 4, name: 'ETHEREAL ROSE', img: '/purseimages/0d53abf614a4e5b642a635fe63b141cf.jpg' },
  { id: 5, name: 'MIDNIGHT ONYX', img: '/purseimages/19bc2c8dfe220cfc51dcf5b76bca9130.jpg' },
  { id: 6, name: 'VELVET DUSK', img: '/purseimages/19fd9022b97d1c22fec4bfd71e9206f5.jpg' },
  { id: 7, name: 'AURELIA SUN', img: '/purseimages/2748d331001a381c65565c1a0c52ea02.jpg' },
  { id: 8, name: 'PRISM LIGHT', img: '/purseimages/2cc87a875be4286c59d0196f00fad7a8.jpg' },
  { id: 9, name: 'IVORY MIST', img: '/purseimages/2e79dc3b2c9d0722b1246b60fa05f374.jpg' },
  { id: 10, name: 'SOLSTICE AMBER', img: '/purseimages/3221903d27bc6efe511547368a5b4d87.jpg' },
  { id: 11, name: 'ZENITH BLUE', img: '/purseimages/3337ea998809cbe7ebafc61b9aebb337.jpg' },
  { id: 12, name: 'MIRAGE SAND', img: '/purseimages/427eae92873a6cc5090498a693ad00bf.jpg' },
  { id: 13, name: 'NOVA SILVER', img: '/purseimages/464159df881d57138d40a2b8d14ea7fe.jpg' },
  { id: 14, name: 'AMETHYST BLOOM', img: '/purseimages/50f89eb1f7100112d7885d354fd4b5df.jpg' },
  { id: 15, name: 'SAFFRON GLOW', img: '/purseimages/5303b8b1bb3c11d016f9302ea279a9d8.jpg' },
  { id: 16, name: 'EMERALD ISLE', img: '/purseimages/5f4861d502f31aa619edee61342d6267.jpg' },
  { id: 17, name: 'OBSIDIAN NIGHT', img: '/purseimages/605207e9928b51005d07959781a54b0b.jpg' },
  { id: 18, name: 'QUARTZ SPARK', img: '/purseimages/6548837d1d99b44c6ba283c4eb83c65c.jpg' },
  { id: 19, name: 'RUBY EMBER', img: '/purseimages/addpic.jpg' },
  { id: 20, name: 'MIDNIGHT EMBER', img: '/purseimages/71883dba1242944b3b45b8a36b52ecef.jpg' },
  { id: 21, name: 'JADE WHISPER', img: '/purseimages/77b8b510504ad2c566ceab0502028b62.jpg' },
  { id: 22, name: 'OPAL DREAM', img: '/purseimages/77d6a44063e71329cc33d5b7fe930f41.jpg' },
  { id: 23, name: 'TOPAZ GLOW', img: '/purseimages/794a978cdb44067a86e2aaede3c432e6.jpg' },
  { id: 24, name: 'DIAMOND PEAK', img: '/purseimages/9533eb09aa2259ecf090f8e6289186f0.jpg' },
  { id: 25, name: 'SLATE SHIMMER', img: '/purseimages/aec8094326e9b52c47f7db8ff1695864.jpg' },
  { id: 26, name: 'BRONZE TIDE', img: '/purseimages/b8440adc94d5060a4786f776b95f90d4.jpg' },
  { id: 27, name: 'LILAC HAZE', img: '/purseimages/bb4ee7581d3d0a1e3b22f0c673e0de51.jpg' },
  { id: 28, name: 'COPPER COIL', img: '/purseimages/c27413838a51118220ff9cdc2d660df1.jpg' },
  { id: 29, name: 'TURQUOISE SEA', img: '/purseimages/c2ce0e59a131d558433f78c5726e7e69.jpg' },
  { id: 30, name: 'PEARL ESSENCE', img: '/purseimages/c778db75030d061ffaae3df519aad346.jpg' },
  { id: 31, name: 'SILVER MIST', img: '/purseimages/d2f55c6cbf1774dc98aefcee20460da8.jpg' },
  { id: 32, name: 'CORAL REEF', img: '/purseimages/d46646c190e444a0e966049a3c30003e.jpg' },
  { id: 33, name: 'SHADOW SILK', img: '/purseimages/dfa0d213f550cb39df5c03af9c7c237b.jpg' },
  { id: 34, name: 'GILDED LEAF', img: '/purseimages/e1b8539b08dcf09e23fdf502e962b45b.jpg' },
  { id: 35, name: 'MOONLIGHT SATIN', img: '/purseimages/e61c313df774997efdd9e522c82b1f7e.jpg' },
  { id: 36, name: 'STARRY NIGHT', img: '/purseimages/ee278b4a2027243e5087d8023a046cc8.jpg' },
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [customizeProduct, setCustomizeProduct] = useState(null);
  const [beadCount, setBeadCount] = useState(3000);
  const PRICE_PER_BEAD = 2.77;
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isGetInTouchModalOpen, setIsGetInTouchModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderEmailError, setOrderEmailError] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Always scroll to top on load
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('aos-animate');
        }
      });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.classList.remove('no-scroll');
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeMobileMenu();
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setShowThankYou(true);
        form.reset();
        // Close any open modal
        setIsJoinModalOpen(false);
        setCustomizeProduct(null);
        setIsOrderModalOpen(false);
        setTimeout(() => setShowThankYou(false), 5000);
      } else {
        alert("Oops! There was a problem submitting your form");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="app">
      <header id="main-header" className={isScrolled ? 'scrolled' : ''}>
        <nav className="container">
          <div className="logo-container" onClick={handleLogoClick} role="button" aria-label="Crystaliś Home">
            <span className="brand-name">Crystaliś</span>
            <span className="brand-subname">Pratyaksha</span>
          </div>
          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={closeMobileMenu}>Home</a></li>
            <li><a href="#about" onClick={closeMobileMenu}>About</a></li>
            <li><a href="#collections" onClick={closeMobileMenu}>Collection</a></li>
            <li><a href="#contact" onClick={closeMobileMenu}>Contact</a></li>
          </ul>

          <div
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            role="button"
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg">
            <img src="/purseimages/heropicture.avif" alt="Crystaliś Luxury Handcrafted Beaded Purse Editorial - Artistic Fashion Photography" decoding="async" fetchpriority="high" />
          </div>
          <div className="hero-content">
            <h1 className="reveal-text">
              THE ART OF <br /><span>PRECISION</span>
              <span className="sr-only"> - Handcrafted Beaded Purses & Luxury Crystal Bags</span>
            </h1>
            <p className="fade-in">Meticulously handcrafted luxury beaded purses and crystal bags, one bead at a time. The ultimate artisanal fashion accessory for weddings, parties, and elite events.</p>
            <div className="hero-actions fade-in">
              <a href="#collections" className="btn btn-primary">EXPLORE COLLECTION</a>
              <button onClick={() => setCustomizeProduct({ name: 'Custom Design', img: '/purseimages/heropicture.avif' })} className="btn btn-secondary">CUSTOMIZE YOUR DESIGN</button>
              <button onClick={() => setIsOrderModalOpen(true)} className="btn btn-primary">ORDER NOW</button>
            </div>
            <div className="scroll-indicator" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll to About section">
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="intro-section container" id="about">
          <div className="intro-grid">
            <div className="intro-text" data-aos="fade-up">
              <span className="eyebrow">The Philosophy</span>
              <h2 className="intro-heading">Woven from light,<br />crafted for eternity.</h2>
              <p className="intro-p">At Crystaliś, we believe that a bag is more than an accessory—it's a vessel for your most precious moments. Every bead is hand-selected and meticulously placed to catch the light in a symphony of brilliance.</p>

              <div className="intro-stats">
                <div className="stat-item">
                  <span className="stat-num">2000+</span>
                  <span className="stat-label">Beads per piece</span>
                </div>
                <div className="stat-item">
                  <span className="stat-num">100hrs</span>
                  <span className="stat-label">Hand-crafting</span>
                </div>
              </div>
            </div>
            <div className="intro-image-container" data-aos="reveal-right">
              <div className="image-wrapper main-img">
                <img src="/purseimages/0a5ff4566899da9f41b2c994a704a053.jpg" alt="Exquisite handcrafted beaded purse detail showing precision craftsmanship and intricate beadwork" loading="lazy" decoding="async" />
              </div>
              <div className="image-wrapper sub-img" data-aos="fade-left" data-aos-delay="300">
                <img src="/purseimages/0d53abf614a4e5b642a635fe63b141cf.jpg" alt="Close-up of luxury crystal bead texture on a designer bag by Crystaliś" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        <section className="collection-intro container" id="collections">
          <h2 className="section-title">CRYSTALIŚ BEADED COLLECTION</h2>
          <p className="section-subtitle">A symphony of light and texture, captured in glass and silk. Discover our exclusive range of handcrafted luxury bags and beaded clutches for every occasion in India.</p>
        </section>

        <section className="products-grid container">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="product-card" 
              data-aos="fade-up" 
              data-aos-delay={index % 4 * 100} 
              onClick={() => setCustomizeProduct(product)} 
              role="button" 
              aria-label={`View and customize ${product.name}`}
            >
              <div className="product-image">
                <img src={product.img} alt={`${product.name} - Handcrafted Luxury Beaded Purse by Crystaliś`} loading="lazy" decoding="async" />
                <div className="product-overlay">
                  <span className="btn-quick-view">CUSTOMIZE YOUR DESIGN</span>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
              </div>
            </div>
          ))}
        </section>

        <section className="parallax-section">
          <div className="banner-content" style={{ position: 'relative', zIndex: 2 }}>
            <span className="eyebrow">Crystaliś</span>
            <h2>Crystaliś turns fleeting brilliance into <br /> something you can carry forever. <br />Here every shimmer feels personal, and <br />every piece becomes timeless.</h2>
          </div>
        </section>

        <section className="faq-section container" id="faq">
          <h2 className="section-title">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="faq-grid">
            <div className="faq-item" data-aos="fade-up">
              <h3>How long does it take to craft a beaded purse?</h3>
              <p>Each piece is meticulously handcrafted, taking anywhere from 40 to 100 hours depending on the complexity and bead count. As I'm a full-time software engineer, delivery typically takes 3-6 weeks.</p>
            </div>
            <div className="faq-item" data-aos="fade-up" data-aos-delay="100">
              <h3>Do you offer custom designs and sizes?</h3>
              <p>Absolutely! Crystaliś specializes in bespoke beaded artistry. You can customize the shape, size (up to 50x50cm), colour gradients, and even add custom motifs or initials.</p>
            </div>
            <div className="faq-item" data-aos="fade-up" data-aos-delay="200">
              <h3>Do you ship luxury bags across India?</h3>
              <p>Yes, we provide shipping all across India. The shipping charges are already included in the cost of the purse, so there are no hidden fees at checkout.</p>
            </div>
            <div className="faq-item" data-aos="fade-up" data-aos-delay="300">
              <h3>What materials are used in Crystaliś bags?</h3>
              <p>We use high-quality crystal beads, glass beads, and durable silk/nylon threads. Every bead is hand-selected to ensure maximum brilliance and longevity.</p>
            </div>
          </div>
        </section>

        <section className="newsletter container" id="join">
          <div className="newsletter-inner">
            <h3>Join the Craft</h3>
            <p>Be part of our artisanal journey and collaborate on future masterpieces. Stay updated with our latest luxury beaded handbag collections.</p>
            <div className="newsletter-actions">
              <button onClick={() => setIsJoinModalOpen(true)} className="btn btn-dark-outline">JOIN US</button>
              <button onClick={() => setIsGetInTouchModalOpen(true)} className="btn btn-dark-outline">GET IN TOUCH</button>
              <button onClick={() => setIsOrderModalOpen(true)} className="btn btn-dark-outline">ORDER NOW</button>
              <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="btn btn-dark-outline">CONTACT ON INSTAGRAM</a>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-bottom container">
          <div className="logo-small">Crystaliś</div>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=crystalispurse@gmail.com" target="_blank" rel="noopener noreferrer" className="footer-email-link" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--secondary-color)'} onMouseOut={(e) => e.currentTarget.style.color = 'inherit'}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            crystalispurse@gmail.com
          </a>
          <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="instagram-cta-footer" aria-label="Follow PratyCreates on Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            @pratycreates
          </a>
          <p>&copy; 2026 Crystaliś by Pratyaksha. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Join Modal */}
      {isJoinModalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content">
            <span className="close-modal" onClick={() => setIsJoinModalOpen(false)}>&times;</span>
            <div className="modal-header">
              <h2>JOIN THE CRAFT</h2>
              <p>Share your vision and join our artisanal community.</p>
            </div>
            <form action="https://formspree.io/f/xdayvopv" method="POST" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="join-name">FULL NAME</label>
                <input id="join-name" type="text" name="name" required placeholder="Enter your name" autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="join-email">EMAIL ADDRESS</label>
                <input id="join-email" type="email" name="email" required placeholder="Enter your email" autoComplete="email" />
              </div>
              <div className="form-group">
                <label>HOW WOULD YOU LIKE TO ENGAGE?</label>
                <div className="choice-tiles">
                  <label className="choice-tile">
                    <input type="checkbox" name="interest_crafting" value="Yes" />
                    <div className="tile-content">
                      <span className="tile-icon">✨</span>
                      <span className="tile-text">JOIN THE CRAFTING PROCESS</span>
                    </div>
                  </label>
                  <label className="choice-tile">
                    <input type="checkbox" name="interest_collaboration" value="Yes" />
                    <div className="tile-content">
                      <span className="tile-icon">💎</span>
                      <span className="tile-text">COLLABORATE ON A DESIGN</span>
                    </div>
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="join-notes">TELL US MORE</label>
                <textarea id="join-notes" name="notes" placeholder="How would you like to contribute or collaborate?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'SUBMIT REQUEST'}
              </button>
            </form>
            <div className="modal-footer">
              <p>Follow our journey on Instagram</p>
              <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="instagram-link">@pratycreates</a>
            </div>
          </div>
        </div>
      )}

      {/* Customize Modal */}
      {customizeProduct && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content customize-modal-content">
            <span className="close-modal" onClick={() => setCustomizeProduct(null)}>&times;</span>
            <div className="customize-modal-body">
              <div className="customize-modal-image-section">
                <img src={customizeProduct.img} alt={customizeProduct.name} className="customize-product-img" />
                <div className="price-calculator">
                  <h3>Price Estimator</h3>
                  <div className="calculator-row">
                    <label>Estimated Bead Count:</label>
                    <input
                      type="number"
                      value={beadCount}
                      onChange={(e) => {
                        const val = Math.min(8000, Math.max(0, parseInt(e.target.value) || 0));
                        setBeadCount(val);
                      }}
                      min="500"
                      max="8000"
                      step="100"
                      className="bead-input"
                    />
                  </div>
                  <p className="calculator-note">Standard size (fits iPhone 11) takes ~3000 beads.</p>
                  <div className="estimated-price">
                    Estimated Price: <span>₹{(!isNaN(beadCount) ? (beadCount * PRICE_PER_BEAD).toFixed(2) : '0.00')}</span>
                  </div>
                  <div className="pricing-guide">
                    <h4>💡 Pricing Guide</h4>
                    <ul>
                      <li><strong>Bead count</strong> depends on size — standard phone-sized clutch (fits iPhone 11) uses ~3,000 beads, a small clutch ~2,000, and a large tote up to <strong>8,000 beads max</strong>.</li>
                      <li><strong>Dimensions</strong> directly affect cost — a 15×20 cm bag will need more beads than a 10×12 cm one. Provide height, width & depth for the most accurate quote.</li>
                      <li><strong>Shape complexity</strong> matters — geometric or abstract shapes require extra precision and may add 10–30% to base cost.</li>
                      <li><strong>Special designs</strong> (initials, patterns, colour gradients, custom motifs) are warmly welcomed and may vary pricing accordingly.</li>
                      <li>📦 <strong>Shipping is all over India</strong> — shipping charges are included in the purse cost, no hidden fees!</li>
                      <li>⏳ <strong>Delivery time varies</strong> — I'm a full-time software engineer. Expect 3–6 weeks depending on complexity.</li>
                    </ul>
                    <p className="price-disclaimer">* Price can vary as per the customized request.</p>
                  </div>
                </div>
              </div>

              <div className="customize-modal-form-section">
                <h2>CUSTOMIZE {customizeProduct.name === 'Custom Design' ? 'YOUR PIECE' : customizeProduct.name}</h2>
                <p>Tell us your preferences and we'll craft a unique masterpiece for you.</p>
                <form action="https://formspree.io/f/xdayvopv" method="POST" onSubmit={handleFormSubmit}>
                  <div className="form-group">
                    <label htmlFor="cust-name">Full Name</label>
                    <input id="cust-name" type="text" name="name" placeholder="Your name" required autoComplete="name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cust-size">Size Preference</label>
                    <select id="cust-size" name="size" autoComplete="off">
                      <option value="small">Small (Clutch)</option>
                      <option value="medium">Medium (Handbag)</option>
                      <option value="large">Large (Tote)</option>
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="cust-height">Height (cm) - Max 50cm</label>
                      <input id="cust-height" type="number" name="height" placeholder="e.g. 15" max="50" onChange={(e) => {
                        if (e.target.value > 50) e.target.value = 50;
                      }} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="cust-width">Width (cm) - Max 50cm</label>
                      <input id="cust-width" type="number" name="width" placeholder="e.g. 20" max="50" onChange={(e) => {
                        if (e.target.value > 50) e.target.value = 50;
                      }} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="cust-colour">Primary Colour</label>
                    <input id="cust-colour" type="text" name="colour" placeholder="e.g. Midnight Blue / Gold" autoComplete="off" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cust-notes">Additional Notes</label>
                    <textarea id="cust-notes" name="notes" rows="4" placeholder="Share any specific bead types or design inspirations..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'SENDING...' : 'SUBMIT REQUEST'}
                  </button>
                </form>
                <div className="modal-footer">
                  <p>Or for faster response, ping me on Instagram</p>
                  <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="instagram-cta">
                    <i className="fab fa-instagram"></i> @pratycreates
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Get In Touch Modal */}
      {isGetInTouchModalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content" style={{ textAlign: 'center', maxWidth: '400px' }}>
            <span className="close-modal" onClick={() => setIsGetInTouchModalOpen(false)}>&times;</span>
            <div className="modal-header">
              <h2>GET IN TOUCH</h2>
              <p>Connect with me across these platforms.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '2rem' }}>
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=crystalispurse@gmail.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Email
              </a>
              <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Instagram
              </a>
              <a href="https://www.fiverr.com/pratyaksha11/make-crystal-bead-bags-of-customized-shape-size-and-color?utm_campaign=gigs_show&utm_medium=shared&utm_source=copy_link&utm_term=6e697l" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Fiverr
              </a>
              <a href="https://www.behance.net/pratyaksharma1" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Behance
              </a>
            </div>
          </div>
        </div>
      )}
      {/* Order Now Modal */}
      {isOrderModalOpen && (
        <div className="modal" style={{ display: 'block' }}>
          <div className="modal-content" style={{ maxWidth: '600px' }}>
            <span className="close-modal" onClick={() => setIsOrderModalOpen(false)}>&times;</span>
            <h2>PLACE YOUR ORDER</h2>
            <p>Fill in your details and we'll get your dream piece crafted just for you.</p>
            <form
              action="https://formspree.io/f/xdayvopv"
              method="POST"
              onSubmit={async (e) => {
                e.preventDefault();
                const emailInput = e.target.email.value;
                if (!emailInput.includes('@') || !emailInput.includes('.com')) {
                  setOrderEmailError('Please enter a valid email with @ and .com');
                  return;
                }
                setOrderEmailError('');
                await handleFormSubmit(e);
              }}
            >
              <div className="form-group">
                <label htmlFor="order-name">Full Name *</label>
                <input id="order-name" type="text" name="name" placeholder="Your full name" required autoComplete="name" />
              </div>
              <div className="form-group">
                <label htmlFor="order-colour">Purse Colour *</label>
                <input id="order-colour" type="text" name="colour" placeholder="e.g. Midnight Blue, Gold, Rose Pink" required autoComplete="off" />
              </div>
              <div className="form-group">
                <label htmlFor="order-size">Purse Size Description *</label>
                <textarea id="order-size" name="size_description" rows="3" placeholder="Provide Height × Width × Depth in cm, OR your phone model (e.g. iPhone 14, Samsung S23). Max 50x50cm. Bigger = more beads = higher price!" required></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="order-address">Your Exact Delivery Address *</label>
                <textarea id="order-address" name="address" rows="3" placeholder="Full address with pincode (Shipping is all over India — charges included!)" required autoComplete="street-address"></textarea>
              </div>
              <div className="form-group">
                <label htmlFor="order-phone">Phone Number *</label>
                <input id="order-phone" type="tel" name="phone" placeholder="Your WhatsApp / contact number" pattern="[0-9]{10}" title="Please enter a 10-digit phone number" required autoComplete="tel" />
              </div>
              <div className="form-group">
                <label htmlFor="order-email">Email Address *</label>
                <input
                  id="order-email"
                  type="email"
                  name="email"
                  placeholder="yourname@example.com"
                  onChange={() => setOrderEmailError('')}
                  required
                  autoComplete="email"
                />
                {orderEmailError && <p style={{ color: 'red', fontSize: '0.8rem', marginTop: '0.3rem' }}>{orderEmailError}</p>}
              </div>
              <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'SENDING...' : 'CONFIRM ORDER'}
              </button>
            </form>
            <div className="modal-footer">
              <p>Questions? Ping me on Instagram</p>
              <a href="https://instagram.com/pratycreates" target="_blank" rel="noopener noreferrer" className="instagram-cta">@pratycreates</a>
            </div>
          </div>
        </div>
      )}
      {/* Thank You Modal */}
      {showThankYou && (
        <div className="modal" style={{ display: 'block', zIndex: 3000 }}>
          <div className="modal-content thank-you-modal" style={{ textAlign: 'center', maxWidth: '450px' }}>
            <span className="close-modal" onClick={() => setShowThankYou(false)}>&times;</span>
            <div className="thank-you-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
            <h2>THANK YOU</h2>
            <p>We have received your submissions and we will get back to you shortly.</p>
            <button className="btn btn-primary" onClick={() => setShowThankYou(false)}>CLOSE</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
