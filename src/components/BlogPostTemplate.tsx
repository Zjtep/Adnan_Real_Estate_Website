import React from 'react';
import type { BlogPost } from '../data/blog';
import { baseUrl } from '../lib/base-url';
import { unsplashSrc, unsplashSrcSet } from '../lib/unsplash';
import type { ResponsiveImage } from '../lib/localImage';
import { useScrollAnimation } from '../hooks/use-scroll-animation';
import BlogPostHero from './BlogPostHero';
import BlogPostBody from './BlogPostBody';
import FAQSection from './FAQSection';
import ContactCTA from './ContactCTA';

const TILE_WIDTHS = [200, 300, 400, 600];

interface BlogPostTemplateProps {
  post: BlogPost;
  otherPosts: BlogPost[];
  localHeroImage?: ResponsiveImage;
}

const MoreArticles = ({ otherPosts }: { otherPosts: BlogPost[] }) => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  if (otherPosts.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto">
        <p className="font-body text-xs sm:text-sm uppercase tracking-widest text-[#b7b7b7] mb-4 sm:mb-6">
          More Articles
        </p>
        <div
          ref={ref}
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 animate-on-scroll animate-fade-up ${isVisible ? 'visible' : ''}`}
        >
          {otherPosts.map((other) => (
            <a
              key={other.slug}
              href={`${baseUrl}/blog/${other.slug}`}
              className="group relative block h-20 sm:h-24 overflow-hidden"
            >
              <img
                src={unsplashSrc(other.heroImage, 300)}
                srcSet={unsplashSrcSet(other.heroImage, TILE_WIDTHS)}
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                alt={other.title}
                width={800}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-300" />
              <span className="absolute inset-0 flex items-center justify-center text-center px-2 font-body text-xs sm:text-sm tracking-wide text-white">
                {other.title}
              </span>
            </a>
          ))}
          <a
            href={`${baseUrl}/blog`}
            className="flex items-center justify-center h-20 sm:h-24 border border-gray-200 hover:border-[#0a131e] transition-colors duration-300"
          >
            <span className="font-body text-xs sm:text-sm text-[#0a131e]">View All &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const BlogPostTemplate = ({ post, otherPosts, localHeroImage }: BlogPostTemplateProps) => {
  return (
    <>
      <BlogPostHero post={post} localHeroImage={localHeroImage} />
      <BlogPostBody post={post} />
      {post.faqs.length > 0 && (
        <FAQSection
          heading="Frequently Asked Questions"
          subheading={`Common questions I hear about ${post.category.toLowerCase()} in Cambridge and the Waterloo Region.`}
          items={post.faqs}
        />
      )}
      <MoreArticles otherPosts={otherPosts} />
      <ContactCTA />
    </>
  );
};

export default BlogPostTemplate;
