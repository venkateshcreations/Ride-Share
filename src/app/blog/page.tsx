import { Metadata } from "next";
import { Car, Leaf, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog - RideShare+",
  description: "Latest stories and insights from the RideShare+ community.",
};

const posts = [
  {
    slug: "how-we-saved-2-million",
    title: "How Our Community Saved $2 Million",
    excerpt: "A breakdown of how RideShare+ users are saving money and reducing emissions.",
    date: "January 10, 2026",
    category: "Community",
  },
  {
    slug: "safety-first",
    title: "Our Safety Promise: Verified Profiles & Real-Time Tracking",
    excerpt: "How we build trust in every ride with robust safety measures.",
    date: "December 15, 2025",
    category: "Safety",
  },
  {
    slug: "sustainable-travel",
    title: "The Future of Sustainable Travel",
    excerpt: "Carpooling is making a comeback, and it's better for the planet.",
    date: "November 28, 2025",
    category: "Sustainability",
  },
  {
    slug: "tips-for-first-time",
    title: "第一次拼车? 这里有一些建议",
    excerpt: "新手指南: 第一次拼车需要注意什么.",
    date: "November 10, 2025",
    category: "Guides",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold mb-6">Blog</h1>
      <p className="text-lg text-[var(--foreground-muted)] mb-12">
        Stories, insights, and updates from the RideShare+ community.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {posts.map((post) => (
          <article key={post.slug} className="card p-6">
            <div className="flex items-center gap-2 text-sm text-[var(--foreground-muted)] mb-3">
              <span className="px-2 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)]">
                {post.category}
              </span>
              <span>{post.date}</span>
            </div>
            <h2 className="text-xl font-bold mb-2">{post.title}</h2>
            <p className="text-[var(--foreground-muted)]">{post.excerpt}</p>
          </article>
        ))}
      </div>

      <div className="mt-16 card p-8">
        <h2 className="text-2xl font-bold mb-4">Write for RideShare+</h2>
        <p className="text-[var(--foreground-muted)] mb-4">
          Have a story to share? We welcome guest posts from our community.
        </p>
        <p className="text-[var(--foreground-muted)]">
          Email us at <span className="text-[var(--primary)]">blog@rideshare.com</span>
        </p>
      </div>
    </div>
  );
}