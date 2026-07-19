import React from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from './ui/accordion';

export type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  heading?: string;
  subheading?: string;
  items: FAQItem[];
  className?: string;
};

const FAQSection = ({
  heading = 'Frequently Asked Questions',
  subheading,
  items,
  className = 'bg-[#f8f8f8]',
}: FAQSectionProps) => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section className={`py-12 sm:py-16 md:py-24 px-4 sm:px-6 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-light text-[#0a131e] mb-3 sm:mb-4 px-4">
            {heading}
          </h2>
          <div className="h-px w-12 sm:w-16 bg-[#b7b7b7] mx-auto mb-4 sm:mb-6" />
          {subheading && (
            <p className="font-body text-sm sm:text-base text-[#6c757d] max-w-2xl mx-auto px-4">
              {subheading}
            </p>
          )}
        </div>

        <Accordion type="single" collapsible className="bg-white px-4 sm:px-6 md:px-8">
          {items.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="font-heading text-base sm:text-lg font-light text-[#0a131e] !no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="font-body text-sm sm:text-base text-[#6c757d] leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
