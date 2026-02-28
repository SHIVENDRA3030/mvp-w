export default function BrandsBar() {
    const brands = [
        'Buffalo Trace', 'Glenfiddich', 'Maker\'s Mark',
        'Woodford Reserve', 'Lagavulin', 'Wild Turkey', 'Balvenie'
    ]

    return (
        <section className="brands-bar">
            <div className="container">
                <span className="brands-label">Featured Distilleries</span>
                <div className="brands-logos">
                    {brands.map((brand) => (
                        <span key={brand} className="brand-logo">{brand}</span>
                    ))}
                </div>
            </div>
        </section>
    )
}
