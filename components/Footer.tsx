import Link from 'next/link';

const Footer = () => {
    return (
        <footer style={{
            background: 'var(--card-bg)',
            padding: '4rem 0',
            marginTop: '4rem',
            borderTop: '1px solid var(--glass-border)'
        }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                <div>
                    <h3 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Nexus Digital</h3>
                    <p style={{ opacity: 0.7 }}>
                        Elevating brands through data-driven digital marketing strategies.
                    </p>
                </div>

                <div>
                    <h4>Services</h4>
                    <ul style={{ listStyle: 'none', marginTop: '1rem', opacity: 0.8 }}>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="#">SEO Optimization</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="#">PPC Advertising</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="#">Content Marketing</Link></li>
                    </ul>
                </div>

                <div>
                    <h4>Company</h4>
                    <ul style={{ listStyle: 'none', marginTop: '1rem', opacity: 0.8 }}>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="/blog">Blog</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="#">About Us</Link></li>
                        <li style={{ marginBottom: '0.5rem' }}><Link href="#">Careers</Link></li>
                    </ul>
                </div>

                <div>
                    <h4>Connect</h4>
                    <ul style={{ listStyle: 'none', marginTop: '1rem', opacity: 0.8 }}>
                        <li style={{ marginBottom: '0.5rem' }}><a href="#">Twitter</a></li>
                        <li style={{ marginBottom: '0.5rem' }}><a href="#">LinkedIn</a></li>
                        <li style={{ marginBottom: '0.5rem' }}><a href="#">Instagram</a></li>
                    </ul>
                </div>
            </div>

            <div className="container" style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--glass-border)',
                textAlign: 'center',
                opacity: 0.5,
                fontSize: '0.9rem'
            }}>
                &copy; {new Date().getFullYear()} Nexus Digital. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
