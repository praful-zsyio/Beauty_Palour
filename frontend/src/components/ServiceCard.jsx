import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiClock, FiStar, FiArrowRight } from 'react-icons/fi';
import { GiFlowerTwirl, GiLipstick, GiNails, GiHairStrands } from 'react-icons/gi';
import './ServiceCard.css';

const categoryIcons = {
    Hair: GiHairStrands,
    Skin: GiFlowerTwirl,
    Nails: GiNails,
    Makeup: GiLipstick,
    Spa: GiFlowerTwirl,
    Bridal: GiFlowerTwirl,
    Academy: GiFlowerTwirl,
};

const categoryFallbackImages = {
    Hair: '/images/cat-hair.jpg',
    Skin: '/images/cat-skin.jpg',
    Nails: '/images/cat-nails.jpg',
    Makeup: '/images/cat-makeup.jpg',
    Spa: '/images/cat-spa.jpg',
    Bridal: '/images/cat-bridal.jpg',
    Academy: '/images/academy-vanity.jpg',
};

export default function ServiceCard({ service, index = 0 }) {
    const discount = service.discountedPrice && service.discountedPrice < service.price;
    const discountPct = discount ? Math.round(((service.price - service.discountedPrice) / service.price) * 100) : 0;
    const imageSrc = service.thumbnail || categoryFallbackImages[service.category] || '/images/studio-editorial.jpg';

    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="service-card"
        >
            <div className="service-card-image">
                <img src={imageSrc} alt={service.name} loading="lazy" />
                <div className="service-card-badges">
                    <span className="svc-badge">{service.category}</span>
                    {discount && (
                        <span className="svc-badge svc-badge-accent">-{discountPct}%</span>
                    )}
                    {service.isFeatured && (
                        <span className="svc-badge svc-badge-dark">Featured</span>
                    )}
                </div>
            </div>

            <div className="service-card-body">
                <h3 className="service-card-title">{service.name}</h3>
                <p className="service-card-desc">
                    {service.shortDescription || (service.description ? service.description.slice(0, 90) + '...' : '')}
                </p>

                <div className="service-card-meta">
                    <span className="svc-rating">
                        <FiStar size={12} style={{ color: 'var(--brass)', fill: 'var(--brass)' }} />
                        {service.ratings?.toFixed(1) || '5.0'} ({service.numReviews || 0})
                    </span>
                    <span className="svc-duration">
                        <FiClock size={12} />
                        {service.duration} min
                    </span>
                </div>

                <div className="service-card-footer">
                    <div className="service-price">
                        {discount && (
                            <span className="price-original">₹{service.price.toLocaleString()}</span>
                        )}
                        <span className="price-main">₹{(service.discountedPrice || service.price).toLocaleString()}</span>
                    </div>
                    <Link to={`/services/${service._id}`} className="btn btn-ink btn-sm service-btn">
                        View <FiArrowRight size={12} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
