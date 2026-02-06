import Link from 'next/link';

interface BlogPost {
    title: string;
    excerpt: string;
    slug: string;
    date: string;
    category: string;
}

const BlogCard: React.FC<{ post: BlogPost }> = ({ post }) => {
    return (
        <Link href={`/blog/${post.slug}`} className="glass-card" style={{
            display: 'block',
            transition: 'transform 0.2s',
            cursor: 'pointer'
        }}>
            <div style={{ marginBottom: '1rem' }}>
                <span style={{
                    background: 'rgba(var(--primary-h), 100, 50, 0.2)',
                    color: 'var(--primary)',
                    padding: '0.2rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.8rem'
                }}>
                    {post.category}
                </span>
                <span style={{
                    float: 'right',
                    fontSize: '0.8rem',
                    opacity: 0.6
                }}>
                    {post.date}
                </span>
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{post.title}</h3>
            <p style={{ opacity: 0.7, fontSize: '0.95rem' }}>{post.excerpt}</p>
            <div style={{ marginTop: '1.5rem', color: 'var(--secondary)', fontWeight: 600 }}>
                Read Article &rarr;
            </div>
        </Link>
    );
};

export default BlogCard;
