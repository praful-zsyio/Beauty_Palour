import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import './Gallery.css';

const salonPhotos = [
    '/images/hero-salon.jpg',
    '/images/studio-editorial.jpg',
    '/images/academy-vanity.jpg',
    '/images/cat-spa.jpg',
];

const galleryItems = [
    { id: 1, category: 'Bridal', title: 'Elegant Bridal Look', image: '/images/cat-bridal.jpg' },
    { id: 2, category: 'Hair', title: 'Balayage Highlights', image: '/images/hair-balayage.jpg' },
    { id: 3, category: 'Makeup', title: 'Party Glam Makeup', image: '/images/cat-makeup.jpg' },
    { id: 4, category: 'Nails', title: 'Floral Nail Art', image: '/images/cat-nails.jpg' },
    { id: 5, category: 'Skin', title: 'Hydra Facial Glow', image: '/images/cat-skin.jpg' },
    { id: 6, category: 'Bridal', title: 'Traditional Bridal', image: '/images/bridal-traditional.jpg' },
    { id: 7, category: 'Hair', title: 'Keratin Treatment', image: '/images/cat-hair.jpg' },
    { id: 8, category: 'Makeup', title: 'Engagement Makeup', image: '/images/makeup-engagement.jpg' },
    { id: 9, category: 'Nails', title: 'French Tip Design', image: '/images/academy-vanity.jpg' },
    { id: 10, category: 'Skin', title: 'Anti-Aging Facial', image: '/images/studio-editorial.jpg' },
    { id: 11, category: 'Bridal', title: 'Mehendi Ceremony', image: '/images/cat-spa.jpg' },
    { id: 12, category: 'Hair', title: 'Hair Coloring', image: '/images/hero-salon.jpg' },
];

const CATS = ['All', 'Bridal', 'Hair', 'Makeup', 'Nails', 'Skin'];

export default function Gallery() {
    const [activecat, setActiveCat] = useState('All');
    const filtered = activecat === 'All' ? galleryItems : galleryItems.filter(g => g.category === activecat);

    return (
        <div>
            <Helmet>
                <title>Gallery | Shivani Beauty Salon &amp; Academy</title>
                <meta name="description" content="Browse our stunning portfolio of bridal looks, hair transformations, makeup artistry, and nail designs at Shivani Beauty Salon & Academy, Pithampur." />
            </Helmet>

            <section className="page-hero">
                <div className="page-hero-bg" />
                <div className="container">
                    <motion.div className="page-hero-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="section-label" style={{ justifyContent: 'center', color: 'rgba(255,255,255,0.7)' }}>Our Work</div>
                        <h1 className="page-hero-title">Beauty <span className="text-gold">Gallery</span></h1>
                        <p className="page-hero-desc">A showcase of our finest beauty transformations and artistry</p>
                    </motion.div>
                </div>
            </section>

            {/* ── Real Salon Photos Section ── */}
            <section className="salon-photos-section">
                <div className="container">
                    <motion.div
                        className="section-header"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: '2.5rem' }}
                    >
                        <div className="section-label" style={{ justifyContent: 'center' }}>Inside Our Salon</div>
                        <h2 className="section-title">Our Salon <span className="text-gradient">Gallery</span></h2>
                        <p style={{ color: 'var(--slate)', maxWidth: '520px', margin: '0.75rem auto 0' }}>
                            Step inside Shivani Beauty Salon &amp; Academy — where every corner is crafted for your comfort and beauty.
                        </p>
                    </motion.div>

                    <div className="salon-photo-grid">
                        {salonPhotos.map((src, index) => (
                            <motion.div
                                key={index}
                                className="salon-photo-item"
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.1 }}
                                whileHover={{ scale: 1.03 }}
                            >
                                <img src={src} alt={`Shivani Beauty Salon - Photo ${index + 1}`} loading="lazy" />
                                <div className="salon-photo-overlay">
                                    <span>Shivani Beauty Salon &amp; Academy</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Category Portfolio Grid ── */}
            <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <div className="section-label" style={{ justifyContent: 'center' }}>Our Portfolio</div>
                    <h2 className="section-title">Browse by <span className="text-gradient">Category</span></h2>
                </motion.div>

                <div className="category-pills" style={{ justifyContent: 'center', marginBottom: '2.5rem' }}>
                    {CATS.map((c) => (
                        <motion.button key={c} className={`category-pill ${activecat === c ? 'active' : ''}`}
                            onClick={() => setActiveCat(c)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            {c}
                        </motion.button>
                    ))}
                </div>

                <motion.div className="gallery-grid" layout>
                    <AnimatePresence>
                        {filtered.map((item, i) => (
                            <motion.div key={item.id} className="gallery-item"
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.35, delay: i * 0.04 }}
                                whileHover={{ scale: 1.02 }}
                            >
                                <div className="gallery-item-inner" style={{ position: 'relative', width: '100%', height: '100%' }}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                                    />
                                    <div className="gallery-overlay">
                                        <span className="gallery-cat">{item.category}</span>
                                        <p className="gallery-title">{item.title}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
