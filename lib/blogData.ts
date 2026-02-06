export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
    image?: string;
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'future-of-seo-2026',
        title: 'The Future of SEO in 2026: AI and Beyond',
        excerpt: 'Discover how artificial intelligence is reshaping search engine optimization and what you need to do to stay ahead.',
        date: 'February 6, 2026',
        category: 'SEO',
        content: `
      <p>Search Engine Optimization (SEO) has undergone a massive transformation in the last few years. With the rise of AI-powered search engines, keywords are no longer the only king—context is.</p>
      <h2>The Rise of AI Search</h2>
      <p>Generative AI answers are pushing organic results further down the page. To survive, content must be:"</p>
      <ul>
        <li>Highly authoritative and verifiable.</li>
        <li>Optimized for conversational queries.</li>
        <li>Rich with unique insights that AI cannot easily replicate.</li>
      </ul>
      <h2>Voice Search and Personalization</h2>
      <p>As smart devices proliferate, voice search optimization is critical. People speak differently than they type. Your content needs to answer natural language questions directly and concisely.</p>
      <p>Stay tuned for more updates on how Nexus Digital can help you navigate these changes.</p>
    `
    },
    {
        slug: 'maximizing-ppc-roi',
        title: 'Maximizing ROI on Your PPC Campaigns',
        excerpt: 'Stop wasting money on ineffective ads. Learn the strategies top marketers use to get the best return on ad spend.',
        date: 'January 28, 2026',
        category: 'PPC',
        content: `
      <p>Pay-Per-Click (PPC) advertising is one of the fastest ways to drive traffic, but it can also be a money pit if not managed correctly.</p>
      <h2>Targeting the Right Audience</h2>
      <p>Broad matching is often a mistake. Use negative keywords aggressively to filter out irrelevant traffic. Focus on long-tail keywords that indicate high purchase intent.</p>
      <h2>Landing Page Optimization</h2>
      <p>Your ad might be perfect, but if your landing page is slow or confusing, you will lose the lead. Ensure your message match is tight—the headline on the landing page should reflect the ad copy.</p>
    `
    },
    {
        slug: 'social-media-trends',
        title: 'Social Media Trends You Cannot Ignore',
        excerpt: 'From short-form video to authentic storytelling, these are the trends dominating social feeds right now.',
        date: 'January 15, 2026',
        category: 'Social Media',
        content: `
      <p>Social media is no longer just about likes; it's about building community.</p>
      <h2>Video First</h2>
      <p>Short-form video continues to dominate. Platforms like TikTok and Instagram Reels are prioritizing content that entertains and educates in under 60 seconds.</p>
      <h2>Authenticity Wins</h2>
      <p>Highly polished, over-produced content is out. Users want to see the real people behind the brand. Behind-the-scenes content and user-generated content (UGC) are performing better than ever.</p>
    `
    }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find(post => post.slug === slug);
}
