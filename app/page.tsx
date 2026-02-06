import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import Button from '@/components/ui/Button';

export default function Home() {
  const services = [
    {
      title: "SEO Optimization",
      description: "Rank higher on search engines and attract organic traffic with our data-driven SEO strategies.",
      icon: "🔍"
    },
    {
      title: "PPC Campaigns",
      description: "Maximize ROI with targeted featured pay-per-click advertising campaigns on Google and Social Media.",
      icon: "📈"
    },
    {
      title: "Social Media",
      description: "Engage your audience and build brand loyalty through creative social media management.",
      icon: "📱"
    },
    {
      title: "Content Marketing",
      description: "Compelling content that resonates with your audience and drives conversions.",
      icon: "✍️"
    }
  ];

  return (
    <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
      <Hero
        title="Elevate Your Digital Presence"
        subtitle="We blend creativity with data to deliver marketing strategies that drive real growth for your business."
        ctaText="Start Your Journey"
      />

      <section id="services" className="container" style={{ padding: '4rem 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Services</h2>
          <p style={{ opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>
            Comprehensive digital marketing solutions tailored to your unique business goals.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem'
        }}>
          {services.map((s, i) => (
            <ServiceCard key={i} title={s.title} description={s.description} icon={s.icon} />
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--glass-bg)', padding: '6rem 0', margin: '4rem 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4rem' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Why Choose <span className="gradient-text">Nexus Digital</span>?</h2>
            <p style={{ opacity: 0.8, marginBottom: '2rem', fontSize: '1.1rem' }}>
              We don't just execute campaigns; we build partnerships. Our team consists of industry experts dedicated to staying ahead of the curve.
            </p>
            <ul style={{ listStyle: 'none' }}>
              {['Data-Driven Decisions', 'Transparent Reporting', 'Creative Excellence', 'ROI Focused'].map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--secondary)' }}>✓</span> {item}
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '2rem' }}>
              <Button variant="outline">Learn More About Us</Button>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
            <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', position: 'relative' }}>
              <div style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '1rem' }}>98%</div>
              <div style={{ opacity: 0.7 }}>Client Satisfaction Rate</div>
              <div style={{ fontSize: '4rem', color: 'var(--accent)', margin: '2rem 0 1rem 0' }}>300+</div>
              <div style={{ opacity: 0.7 }}>Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="container" style={{ textAlign: 'center', padding: '6rem 1rem' }}>
        <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 2rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Ready to Scale?</h2>
          <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
            Let's discuss how we can help you achieve your digital marketing goals.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button>Get a Free Consultation</Button>
            <Button variant="outline">View Case Studies</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
