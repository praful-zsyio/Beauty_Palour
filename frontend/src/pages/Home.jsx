import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiCalendar, FiAward, FiPhone, FiChevronDown, FiShield, FiHeart, FiFeather } from 'react-icons/fi';
import { GiFlowerTwirl, GiLipstick, GiNails, GiHairStrands } from 'react-icons/gi';
import { Helmet } from 'react-helmet-async';
import { useServiceStore } from '../store';
import ServiceCard from '../components/ServiceCard';
import './Home.css';

const stats = [
  { number: '5000+', label: 'Happy Clients', index: '01' },
  { number: '15+', label: 'Years Experience', index: '02' },
  { number: '50+', label: 'Expert Artists', index: '03' },
  { number: '200+', label: 'Services Offered', index: '04' },
];

const categories = [
  { name: 'Hair Care', icon: GiHairStrands, desc: 'Cuts, Color & Styling', index: '01', image: '/images/cat-hair.jpg' },
  { name: 'Bridal', icon: GiFlowerTwirl, desc: 'Complete Bridal Packages', index: '02', image: '/images/cat-bridal.jpg' },
  { name: 'Makeup', icon: GiLipstick, desc: 'Party & Event Makeup', index: '03', image: '/images/cat-makeup.jpg' },
  { name: 'Nail Art', icon: GiNails, desc: 'Manicure & Pedicure', index: '04', image: '/images/cat-nails.jpg' },
  { name: 'Skin Care', icon: GiFlowerTwirl, desc: 'Facials & Treatments', index: '05', image: '/images/cat-skin.jpg' },
  { name: 'Spa', icon: GiFlowerTwirl, desc: 'Relaxation & Wellness', index: '06', image: '/images/cat-spa.jpg' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Bride', rating: 5, text: 'Shivani Beauty transformed my wedding day! The bridal makeup was absolutely stunning and lasted all day. I felt like a princess! Highly recommend to every bride.', avatar: 'P' },
  { name: 'Anita Patel', role: 'Regular Client', rating: 5, text: "The best salon experience I've ever had. The staff is professional, the ambience is luxurious, and the results are always amazing. Worth every rupee!", avatar: 'A' },
  { name: 'Sunita Verma', role: 'Academy Student', rating: 5, text: 'Enrolled in their makeup course and it completely changed my career! The trainers are world-class and the curriculum is industry-focused. Got placed within a month!', avatar: 'S' },
];

const whyFeatures = [
  { icon: FiAward, title: 'Expert Artists', desc: 'Internationally trained beauty professionals' },
  { icon: FiFeather, title: 'Premium Products', desc: 'Only certified, skin-safe luxury products' },
  { icon: FiShield, title: 'Hygienic Standards', desc: 'ISO-certified cleanliness protocols' },
  { icon: FiHeart, title: 'Personalized Care', desc: 'Customized services for every client' },
];

export default function Home() {
  const heroRef = useRef(null);
  const { services, fetchServices, isLoading } = useServiceStore();

  useEffect(() => {
    fetchServices({ featured: true, limit: 6 });
  }, []);

  return (
    <main ref={heroRef} className="home-page">
      <Helmet>
        <title>Shivani Beauty Salon & Academy | Premium Beauty Services</title>
        <meta
          name="description"
          content="Premium beauty salon and academy offering bridal makeup, hair styling, skin treatments, nail art, spa services and professional beauty courses."
        />
      </Helmet>

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero-salon.jpg" alt="" className="hero-bg-image" />
          <div className="hero-vignette" />
        </div>

        <div className="hero-content">
          <div className="container">
            <div className="hero-layout">
              <div className="hero-inner">
                <motion.p
                  className="hero-eyebrow"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  Premium Beauty Salon &amp; Academy
                </motion.p>

                <motion.h1
                  className="hero-title"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  Discover Your
                  <br />
                  <span className="hero-title-accent">True Beauty</span>
                  <br />
                  <em className="hero-title-italic">Unleashed</em>
                </motion.h1>

                <motion.p
                  className="hero-subtitle"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                >
                  Experience world-class beauty treatments by expert artists.
                  From bridal transformations to everyday glamour — we make every moment magical.
                </motion.p>

                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link to="/book" className="btn btn-brass btn-lg">
                    <FiCalendar size={15} />
                    Book Appointment
                  </Link>
                  <Link to="/services" className="btn btn-ghost btn-lg">
                    Explore Services
                    <FiArrowRight size={15} />
                  </Link>
                </motion.div>

                <motion.div
                  className="hero-trust"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.62 }}
                >
                  <div className="trust-stars">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <FiStar key={i} size={13} style={{ fill: 'var(--brass-hi)', color: 'var(--brass-hi)' }} />
                    ))}
                  </div>
                  <span>4.9/5 from 2,000+ reviews</span>
                </motion.div>
              </div>

              {/* Architectural Ledger Highlights */}
              <motion.aside
                className="hero-ledger"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="ledger-row">
                  <span className="ledger-idx">01</span>
                  <div className="ledger-copy">
                    <p className="ledger-title">Bridal Special</p>
                    <p className="ledger-sub">Starting ₹5,000</p>
                  </div>
                </div>
                <div className="ledger-row">
                  <span className="ledger-idx">02</span>
                  <div className="ledger-copy">
                    <p className="ledger-title">Top Rated</p>
                    <p className="ledger-sub">5000+ Clients</p>
                  </div>
                </div>
                <div className="ledger-row">
                  <span className="ledger-idx">03</span>
                  <div className="ledger-copy">
                    <p className="ledger-title">Academy</p>
                    <p className="ledger-sub">Enroll Now</p>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </div>

        <a href="#stats" className="hero-scroll-cue" aria-label="Scroll down">
          <span>Scroll to explore</span>
          <FiChevronDown size={20} className="cue-chevron" />
        </a>
      </section>

      {/* ===== BONE PAPER SHEET ===== */}
      <div className="sheet">
        {/* ===== STATS ===== */}
        <section id="stats" className="stats-section">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="stat-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="stat-idx">{stat.index}</span>
                  <h3 className="stat-number">{stat.number}</h3>
                  <p className="stat-label">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CATEGORIES ===== */}
        <section className="section categories-section">
          <div className="container">
            <motion.div
              className="section-header-split"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="section-label">Our Expertise</div>
                <h2 className="section-title">
                  Services That <span>Transform</span> You
                </h2>
              </div>
              <p className="section-desc">
                From head to toe, we offer complete beauty solutions tailored just for you.
              </p>
            </motion.div>

            <div className="categories-grid">
              {categories.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <motion.div
                    key={cat.name}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={`/services?category=${cat.name.replace(' ', '')}`}
                      className="category-card"
                    >
                      <div className="category-media">
                        <img src={cat.image} alt={cat.name} loading="lazy" />
                      </div>
                      <div className="category-body">
                        <div className="category-top">
                          <span className="category-idx">{cat.index}</span>
                          <Icon className="category-icon" size={18} />
                        </div>
                        <h3 className="category-name">{cat.name}</h3>
                        <p className="category-desc">{cat.desc}</p>
                        <span className="category-arrow">
                          <FiArrowRight size={15} />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== FEATURED SERVICES ===== */}
        <section className="section featured-section">
          <div className="container">
            <motion.div
              className="section-header-split"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="section-label">Top Picks</div>
                <h2 className="section-title">
                  Featured <span>Services</span>
                </h2>
              </div>
              <Link to="/services" className="btn btn-ink">
                View All Services <FiArrowRight size={14} />
              </Link>
            </motion.div>

            {isLoading ? (
              <div className="services-skeleton grid-3">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 380 }} />
                ))}
              </div>
            ) : services.length > 0 ? (
              <div className="grid grid-3" style={{ marginTop: '2.5rem' }}>
                {services.map((s, i) => (
                  <ServiceCard key={s._id} service={s} index={i} />
                ))}
              </div>
            ) : (
              <div className="empty-services">
                <p>Services coming soon! Please add services via the admin panel.</p>
                <Link to="/services" className="btn btn-brass" style={{ marginTop: '1.25rem' }}>
                  Browse All Services
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* ===== WHY US (Editorial Split) ===== */}
        <section className="section why-section">
          <div className="container">
            <div className="why-grid">
              <motion.div
                className="why-visual"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="why-monolith">
                  <img
                    src="/images/studio-editorial.jpg"
                    alt="Shivani Beauty Salon & Academy studio craft"
                    className="why-monolith-img"
                    loading="lazy"
                  />
                  <div className="why-monolith-scrim" aria-hidden="true" />
                  <div className="why-monolith-top">
                    <span className="why-mono-label">Est. Studio</span>
                    <FiAward size={20} style={{ color: 'var(--brass-hi)' }} />
                  </div>
                  <div className="why-monolith-body">
                    <p className="why-monolith-serif">Award Winning Salon</p>
                    <p className="why-monolith-num">15+</p>
                  </div>
                  <div className="why-monolith-foot">
                    <div>
                      <span className="why-stat-num">15+</span>
                      <span className="why-stat-label">Years of Excellence</span>
                    </div>
                    <div>
                      <span className="why-stat-num">50+</span>
                      <span className="why-stat-label">Expert Artists</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="why-content"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="section-label">Why Choose Us</div>
                <h2 className="section-title why-title">
                  The <span>Shivani</span> Difference
                </h2>
                <p className="why-body">
                  We blend artistry with expertise to deliver beauty experiences that go beyond expectations. Our team of certified professionals use only premium products and the latest techniques.
                </p>

                <div className="why-features">
                  {whyFeatures.map((f, i) => {
                    const Icon = f.icon;
                    return (
                      <motion.div
                        key={f.title}
                        className="why-feature"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 + 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="feature-icon-box">
                          <Icon size={18} />
                        </div>
                        <div>
                          <h4>{f.title}</h4>
                          <p>{f.desc}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                <Link to="/about" className="btn btn-ink btn-lg" style={{ marginTop: '2rem' }}>
                  Learn More About Us <FiArrowRight size={15} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== TESTIMONIALS (Receipt-style Editorial Notes) ===== */}
        <section className="section testimonials-section">
          <div className="container">
            <motion.div
              className="section-header-split"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div>
                <div className="section-label">Client Stories</div>
                <h2 className="section-title">
                  What Our <span>Clients</span> Say
                </h2>
              </div>
            </motion.div>

            <div className="testimonials-grid">
              {testimonials.map((t, i) => (
                <motion.article
                  key={t.name}
                  className="testimonial-card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="testimonial-head">
                    <div className="testimonial-stars">
                      {[...Array(t.rating)].map((_, j) => (
                        <FiStar key={j} size={13} style={{ fill: 'var(--brass)', color: 'var(--brass)' }} />
                      ))}
                    </div>
                    <span className="testimonial-num">0{i + 1}</span>
                  </div>
                  <p className="testimonial-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testimonial-rule" />
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.avatar}</div>
                    <div>
                      <p className="author-name">{t.name}</p>
                      <p className="author-role">{t.role}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CTA BANNER ===== */}
        <section className="cta-section">
          <div className="container">
            <motion.div
              className="cta-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src="/images/academy-vanity.jpg" alt="" className="cta-bg-image" aria-hidden="true" />
              <div className="cta-bg-scrim" aria-hidden="true" />
              <div className="cta-content">
                <p className="cta-eyebrow">First Visit Offer</p>
                <h2 className="cta-title">
                  Ready for Your <span>Beauty</span> Transformation?
                </h2>
                <p className="cta-desc">
                  Book your appointment today and get 20% OFF your first visit!
                </p>
                <div className="cta-actions">
                  <Link to="/book" className="btn btn-brass btn-lg">
                    <FiCalendar size={15} /> Book Appointment
                  </Link>
                  <a href="tel:+919876543210" className="btn btn-ghost btn-lg">
                    <FiPhone size={15} /> Call Us Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
