import React from 'react';

interface ServiceCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
    return (
        <div className="glass-card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem'
            }}>
                {icon || '★'}
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>{title}</h3>
            <p style={{ opacity: 0.7, lineHeight: 1.6 }}>{description}</p>
        </div>
    );
};

export default ServiceCard;
