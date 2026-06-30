import React, { useState } from 'react';

export default function Products() {

    const [name,setName] = useState("")


    const productsList = [
        { id: 1, name: "Spherical architectural office decor", price: 120, desc: "Sleek and modern 3D printed vase with a smooth satin finish.", img: "art.jpg" },
        { id: 2, name: "Articulated Bear Toy", price: 85, desc: "Fully flexible and highly detailed dragon, printed in multi-color filament.", img: "bear.webp" },
        { id: 3, name: "Adjustable Phone Stand", price: 150, desc: "Keep your workspace clean with specialized slots for phone, pens, and clips.", img: "holderr.jpg" },
        { id: 4, name: "Premium Geometric Vase", price: 210, desc: "Futuristic headphone display stand with built-in cable management.", img: "vase.jpg" },
        { id: 5, name: "Rose-shaped key holder", price: 195, desc: "A must-have for tabletop gamers. Smooth rolling mechanism.", img: "flower.webp" },
        { id: 6, name: "Articulated GODZILLA Toy", price: 65, desc: "Self-watering geometric pot made from bio-degradable PLA plastic.", img: "godzilla.jpg" },
        { id: 7, name: "A keychain with your name on it", price: 340, desc: "Custom photo transformed into a beautiful glowing 3D lamp base.", img: " yourname.webp" },
        { id: 8, name: "A keychain with a photo that appears in the light.", price: 110, desc: "Elegant abstract wolf sculpture to add a modern touch to your living room.", img: "keychain.webp" },
        { id: 9, name: "Gears with different sizes", price: 45, desc: "Sturdy, foldable, and multi-angle stand for comfortable viewing.", img: "trss.jpg" },
        { id: 10, name: "Cyberpunk-style phone holder", price: 520, desc: "Intricate industrial gear design surrounding a silent clock mechanism.", img: "holder.jpg" },
        { id: 11, name: "Articulated long cat keychain", price: 130, desc: "Custom textured 3D printed keycaps compatible with mechanical keyboards.", img: "cat.webp" },
        { id: 12, name: "Modern car game", price: 90, desc: "Set of 4 coasters featuring precise grid layouts of famous cities.", img: "car.jpg" }
    ];
    

    return (
        <div className="products-section">
            <div className="section-header">
                <div className="title-wrapper">
                    <h2 className="section-title">Our Featured Products</h2>
                    <span className="section-subtitle">High-quality 3D printed innovations</span>
                </div>
                <div className="sort-container">
                    <select id="sortSelect" defaultValue="default">
                        <option value="default" disabled>🔄 Sort by Price</option>
                        <option value="low-to-high">Price: Low to High</option>
                        <option value="high-to-low">Price: High to Low</option>
                    </select>
                </div>
            </div>

            <div className="products-grid">
                {productsList.map((product) => (
                    <div className="product-card" key={product.id}>
                        <div className="product-img-box">
                            <img src={product.img} alt={product.name} />
                        </div>
                        <div className="product-info">
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-desc">{product.desc}</p>
                            <div className="product-footer">
                                <span className="product-price">${product.price}</span>
                                <button className="buy-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}