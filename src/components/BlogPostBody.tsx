import React from 'react';
import type { BlogPost } from '../data/blog';
import { baseUrl } from '../lib/base-url';
import { useScrollAnimation } from '../hooks/use-scroll-animation';

interface BlogPostBodyProps {
  post: BlogPost;
}

const BlogPostBody = ({ post }: BlogPostBodyProps) => {
  const { ref: bodyRef, isVisible: bodyVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div
          ref={bodyRef}
          className={`grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12 animate-on-scroll animate-fade-up ${bodyVisible ? 'visible' : ''}`}
        >
          <article className="lg:col-span-2">
            <p className="font-body text-base sm:text-lg text-[#0a131e] leading-relaxed mb-8 sm:mb-10">
              {post.intro}
            </p>

            {post.sections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-8 sm:mb-10">
                <h2 className="font-heading text-xl sm:text-2xl md:text-3xl font-light text-[#0a131e] mb-4 sm:mb-5">
                  {section.heading}
                </h2>
                <div className="h-px w-12 bg-[#b7b7b7] mb-5 sm:mb-6" />
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed mb-4 sm:mb-5"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="space-y-3 mt-5 sm:mt-6">
                    {section.list.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b7b7b7] flex-shrink-0" />
                        <span className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </article>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-5 sm:space-y-6">
              <div className="bg-[#f8f8f8] p-6 sm:p-8 border border-gray-200">
                <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-1">
                  Have a Question?
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed mb-6 sm:mb-8">
                  Every situation is a little different. Tell me what you're working through and I'll give you a straight answer.
                </p>
                <a href={`${baseUrl}/contact`} className="block">
                  <button
                    className="w-full rounded-full bg-[#0a131e] font-button tracking-wider text-xs sm:text-sm px-6 py-3.5 sm:py-4 hover:bg-[#1a2330] transition-colors duration-300"
                    style={{ color: '#ffffff' }}
                  >
                    ASK ADNAN
                  </button>
                </a>
              </div>

              <div className="p-6 sm:p-8 border border-gray-200">
                <p className="font-body text-[11px] uppercase tracking-widest text-[#b7b7b7] mb-2">
                  Written By
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-light text-[#0a131e] mb-2">
                  {post.author}
                </h3>
                <p className="font-body text-sm text-[#6c757d] leading-relaxed">
                  Sales Representative, Shaw Realty Group, Brokerage. Cambridge-based, serving buyers and sellers across the Waterloo Region and Ontario.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogPostBody;
