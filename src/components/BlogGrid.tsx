import React from 'react';
import { blogPosts } from '../data/blog';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';

const CARD_WIDTHS = [400, 600, 900, 1200];

const formatDate = (dateStr: string) =>
  new Date(`${dateStr}T00:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

const BlogGrid = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            Latest Articles
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          <p className="font-body text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            Practical guidance for buyers and sellers, drawn from what actually comes up in conversations with clients.
          </p>
        </div>

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {blogPosts.map((post) => (
            <a
              key={post.slug}
              href={`${baseUrl}/blog/${post.slug}`}
              className="group block overflow-hidden bg-white border border-gray-200 hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                  src={unsplashSrc(post.heroImage, 600)}
                  srcSet={unsplashSrcSet(post.heroImage, CARD_WIDTHS)}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={post.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-3 left-4 font-body text-[11px] uppercase tracking-widest text-white/80">
                  {post.category}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="font-body text-xs text-[#b7b7b7] uppercase tracking-widest mb-2">
                  {formatDate(post.publishDate)} &middot; {post.readTime}
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-light text-[#0a131e] mb-2">
                  {post.title}
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <span className="font-button text-xs tracking-wider text-[#0a131e] group-hover:underline">
                  READ ARTICLE
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
