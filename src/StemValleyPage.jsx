import './StemValleyPage.css'

function StemValleyPage({ user, onLogout }) {
    return (
        <div className="sv-container">
            <div className="sv-mesh-bg"></div>

            <nav className="sv-navbar">
                <div className="sv-logo">Stem Valley India</div>
                <div className="sv-user-menu">
                    <span className="sv-email">{user.email}</span>
                    <button className="sv-logout-btn" onClick={onLogout}>Logout</button>
                </div>
            </nav>

            <header className="sv-hero">
                <div className="sv-hero-content">
                    <h1>Innovating Today for a <br /><span>Smarter Tomorrow</span></h1>
                    <p>We provide cutting-edge IT solutions to transform your business.</p>
                    <button className="sv-cta-btn">Our Services</button>
                </div>
            </header>

            <section className="sv-about">
                <h2>About Us</h2>
                <p>
                    Stem Valley India is a premier IT solutions provider dedicated to delivering
                    excellence in software development, cloud computing, and digital transformation.
                    Our team of experts works tirelessly to build scalable, robust, and innovative
                    solutions tailored to your business needs.
                </p>
            </section>

            <section className="sv-services">
                <h2>Our Solutions</h2>
                <div className="sv-grid">
                    <div className="sv-card">
                        <div className="sv-card-icon">💻</div>
                        <h3>Web Development</h3>
                        <p>Custom websites and web applications built with modern technologies.</p>
                    </div>
                    <div className="sv-card">
                        <div className="sv-card-icon">☁️</div>
                        <h3>Cloud Services</h3>
                        <p>Secure and scalable cloud infrastructure management and migration.</p>
                    </div>
                    <div className="sv-card">
                        <div className="sv-card-icon">🤖</div>
                        <h3>AI & ML</h3>
                        <p>Intelligent automation and data-driven insights for your business.</p>
                    </div>
                    <div className="sv-card">
                        <div className="sv-card-icon">📱</div>
                        <h3>Mobile Apps</h3>
                        <p>Native and cross-platform mobile applications for iOS and Android.</p>
                    </div>
                </div>
            </section>

            <footer className="sv-footer">
                <p>&copy; {new Date().getFullYear()} Stem Valley India. All rights reserved.</p>
            </footer>
        </div>
    )
}

export default StemValleyPage
