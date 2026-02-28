import { Heart, ArrowRight } from 'lucide-react'

const products = [
    {
        name: 'Eagle Rare 10 Year',
        category: 'Bourbon',
        region: 'Kentucky',
        abv: '45%',
        price: 39,
        badge: 'Staff Pick',
        image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80',
    },
    {
        name: 'Talisker 18 Year',
        category: 'Single Malt Scotch',
        region: 'Isle of Skye',
        abv: '45.8%',
        price: 149,
        badge: 'Rare Find',
        image: 'https://images.unsplash.com/photo-1602858776066-c51daf7e6fe5?w=600&q=80',
    },
    {
        name: 'Redbreast 12 Year',
        category: 'Irish Whiskey',
        region: 'Ireland',
        abv: '40%',
        price: 64,
        badge: null,
        image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=600&q=80',
    },
    {
        name: 'Blanton\'s Single Barrel',
        category: 'Bourbon',
        region: 'Kentucky',
        abv: '46.5%',
        price: 89,
        badge: 'Limited',
        image: 'https://images.unsplash.com/photo-1624638331890-baa4dae34c30?w=600&q=80',
    },
    {
        name: 'Lagavulin 16 Year',
        category: 'Islay Scotch',
        region: 'Scotland',
        abv: '43%',
        price: 109,
        badge: 'Fan Favorite',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80',
    },
    {
        name: 'Hibiki Harmony',
        category: 'Japanese Whisky',
        region: 'Japan',
        abv: '43%',
        price: 79,
        badge: null,
        image: 'https://images.unsplash.com/photo-1598018553943-29ace5f56e16?w=600&q=80',
    },
]

export default function Products() {
    return (
        <section className="section products-section" id="collection">
            <div className="container">
                <div className="products-header">
                    <div>
                        <div className="section-label">The Collection</div>
                        <h2 className="section-title">Bottles Worth Savoring</h2>
                        <p className="section-subtitle">
                            From Kentucky bourbon to Islay peat — every bottle is hand-selected by our experts.
                        </p>
                    </div>
                    <a href="#" className="btn btn-outline" style={{ flexShrink: 0 }}>
                        View All
                        <ArrowRight size={14} />
                    </a>
                </div>

                <div className="products-grid">
                    {products.map((product) => (
                        <div key={product.name} className="product-card">
                            <div className="product-image">
                                <img src={product.image} alt={product.name} />
                                {product.badge && (
                                    <span className="product-badge">{product.badge}</span>
                                )}
                                <button className="product-wishlist">
                                    <Heart size={16} />
                                </button>
                            </div>
                            <div className="product-info">
                                <div className="product-category">{product.category}</div>
                                <h3 className="product-name">{product.name}</h3>
                                <div className="product-meta">
                                    <span>{product.region}</span>
                                    <span className="product-meta-dot" />
                                    <span>{product.abv} ABV</span>
                                </div>
                                <div className="product-footer">
                                    <div className="product-price">
                                        ${product.price} <span>/bottle</span>
                                    </div>
                                    <div className="product-action">
                                        Add <ArrowRight size={14} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
