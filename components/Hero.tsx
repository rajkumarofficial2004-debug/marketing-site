interface HeroProps {
    title: string;
    subtitle: string;
    ctaText?: string;
    ctaLink?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, ctaText = "Get Started", ctaLink = "#" }) => {
    return (
        <section style={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Background Glow */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '600px',
                height: '600px',
                background: 'var(--primary-glow)',
                borderRadius: '50%',
                filter: 'blur(100px)',
                zIndex: -1,
                opacity: 0.3
            }}></div>

            <div className="container animate-float">
                <h1 style={{
                    fontSize: '4rem',
                    fontWeight: 800,
                    lineHeight: 1.1,
                    marginBottom: '1.5rem'
                }}>
                    {title.split(' ').map((word, i) => (
                        i === 1 ? <span key={i} className="gradient-text">{word} </span> : <span key={i}>{word} </span>
                    ))}
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    opacity: 0.8,
                    maxWidth: '600px',
                    margin: '0 auto 2rem auto'
                }}>
                    {subtitle}
                </p>
                <a href={ctaLink} className="btn btn-primary">
                    {ctaText}
                </a>
            </div>
        </section>
    );
};

export default Hero;
