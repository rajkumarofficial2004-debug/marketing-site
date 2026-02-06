'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from './ui/Button';

const Navbar = () => {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav
            className="glass-card"
            style={{
                position: 'fixed',
                top: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '90%',
                maxWidth: '1200px',
                zIndex: 100,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.8rem 2rem',
                borderRadius: '50px'
            }}
        >
            <div style={{ fontWeight: 'bold', fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
                <Link href="/">
                    <span className="gradient-text">Nexus</span>Digital
                </Link>
            </div>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                {[
                    { name: 'Home', path: '/' },
                    { name: 'Services', path: '/#services' },
                    { name: 'Blog', path: '/blog' },
                    { name: 'Contact', path: '/#contact' },
                ].map((link) => (
                    <Link
                        key={link.path}
                        href={link.path}
                        style={{
                            color: isActive(link.path) ? 'var(--primary)' : 'var(--foreground)',
                            fontWeight: 500
                        }}
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            <Button variant="primary">Get Started</Button>
        </nav>
    );
};

export default Navbar;
