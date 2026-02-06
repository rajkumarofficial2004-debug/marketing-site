import Link from 'next/link';
import { blogPosts } from '@/lib/blogData';
import BlogCard from '@/components/BlogCard';

export default function BlogIndex() {
    return (
        <main className="container" style={{ padding: '8rem 1rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Our <span className="gradient-text">Blog</span></h1>
                <p style={{ opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>
                    Insights, strategies, and news from the world of digital marketing.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
            }}>
                {blogPosts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                ))}
            </div>
        </main>
    );
}
