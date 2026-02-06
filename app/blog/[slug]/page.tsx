import { notFound } from 'next/navigation';
import { getPostBySlug, blogPosts } from '@/lib/blogData';
import Link from 'next/link';
import Button from '@/components/ui/Button';

// Correct type for Next.js App Router dynamic segment params
// In Next.js 15, params is expected to be a Promise or just the params depending on version, 
// using correct signature for modern Next.js
type Props = {
    params: Promise<{ slug: string }>;
};

// Generate static params for static generation (optional but good for performance)
export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost({ params }: Props) {
    // Await the params object (Next.js 15+ requirement for async params)
    const { slug } = await params;

    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="container" style={{ padding: '8rem 1rem', maxWidth: '800px' }}>
            <Link href="/blog" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '2rem', opacity: 0.7 }}>
                &larr; Back to Blog
            </Link>

            <article>
                <div style={{ marginBottom: '2rem' }}>
                    <span style={{
                        color: 'var(--primary)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        fontSize: '0.9rem',
                        letterSpacing: '1px'
                    }}>
                        {post.category}
                    </span>
                    <h1 style={{ fontSize: '3rem', lineHeight: 1.2, marginTop: '0.5rem', marginBottom: '1rem' }}>
                        {post.title}
                    </h1>
                    <p style={{ opacity: 0.6 }}>Published on {post.date}</p>
                </div>

                <div
                    style={{
                        lineHeight: 1.8,
                        fontSize: '1.1rem',
                        opacity: 0.9
                    }}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                <div style={{ marginTop: '4rem', padding: '2rem', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Need help with your {post.category}?</h3>
                    <p style={{ marginBottom: '1.5rem', opacity: 0.8 }}>Our team of experts can help you implement these strategies for your business.</p>
                    <Button>Contact Us</Button>
                </div>
            </article>
        </main>
    );
}
