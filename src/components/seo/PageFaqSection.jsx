'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function PageFaqSection({
  faqs = [],
  title = 'Frequently Asked Questions',
  subtitle = 'Common questions and answers about care, appointments, and services at NIMS Hospital Jaipur.',
}) {
  const [openIndex, setOpenIndex] = useState(-1);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  const isHoverDevice = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMouseEnter = (idx) => {
    if (isHoverDevice()) {
      setOpenIndex(idx);
    }
  };

  const handleMouseLeave = () => {
    if (isHoverDevice()) {
      setOpenIndex(-1);
    }
  };

  const leftFaqs = faqs
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 0);
  const rightFaqs = faqs
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx % 2 === 1);

  const renderCard = (item, idx) => {
    const isOpen = openIndex === idx;
    return (
      <div
        key={idx}
        onMouseEnter={() => handleMouseEnter(idx)}
        onMouseLeave={handleMouseLeave}
        className={`nims-faq-item ${isOpen ? 'is-open' : ''}`}
      >
        <button
          type="button"
          onClick={() => setOpenIndex(isOpen ? -1 : idx)}
          aria-expanded={isOpen}
          className="nims-faq-trigger"
        >
          <span className="nims-faq-question">{item.question}</span>
          <span className={`nims-faq-chevron-btn ${isOpen ? 'is-open' : ''}`}>
            <ChevronDown size={16} />
          </span>
        </button>
        {isOpen && (
          <div className="nims-faq-answer-wrap">
            <p className="nims-faq-answer">{item.answer}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section aria-label={title} className="nims-faq-section">
      <div className="container nims-faq-container">
        <div className="nims-faq-header">
          <div className="nims-faq-icon-box">
            <HelpCircle size={18} />
          </div>
          <div>
            <h2 className="nims-faq-heading">{title}</h2>
            {subtitle && <p className="nims-faq-subtitle">{subtitle}</p>}
          </div>
        </div>

        {/* Desktop: 2 independent columns so opening one side never leaves empty row space on the other */}
        <div className="nims-faq-columns-desktop">
          <div className="nims-faq-col">
            {leftFaqs.map(({ item, idx }) => renderCard(item, idx))}
          </div>
          <div className="nims-faq-col">
            {rightFaqs.map(({ item, idx }) => renderCard(item, idx))}
          </div>
        </div>

        {/* Mobile / Tablet: single column in exact sequential order */}
        <div className="nims-faq-col-mobile">
          {faqs.map((item, idx) => renderCard(item, idx))}
        </div>
      </div>

      <style>{`
        .nims-faq-section {
          padding: 2.25rem 0;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }
        .nims-faq-container {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 1.25rem;
          box-sizing: border-box;
        }
        .nims-faq-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.15rem;
        }
        .nims-faq-icon-box {
          width: 36px;
          height: 36px;
          border-radius: 0.65rem;
          background: #172a34;
          color: #e5b64a;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 3px 10px rgba(23, 42, 52, 0.14);
        }
        .nims-faq-heading {
          font-size: clamp(1.25rem, 2.2vw, 1.65rem);
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          line-height: 1.2;
        }
        .nims-faq-subtitle {
          font-size: 0.84rem;
          color: #64748b;
          margin: 0.2rem 0 0 0;
          line-height: 1.4;
        }
        .nims-faq-columns-desktop {
          display: none;
        }
        .nims-faq-col-mobile {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        @media (min-width: 900px) {
          .nims-faq-columns-desktop {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.75rem;
            align-items: start;
          }
          .nims-faq-col {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }
          .nims-faq-col-mobile {
            display: none;
          }
        }
        .nims-faq-item {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 0.8rem;
          transition: border-color 0.18s ease, box-shadow 0.18s ease;
          overflow: hidden;
        }
        .nims-faq-item:hover,
        .nims-faq-item.is-open {
          border-color: rgba(189, 23, 28, 0.35);
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.05);
        }
        .nims-faq-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.78rem 1rem;
          background: transparent;
          border: none;
          cursor: pointer;
          text-align: left;
          font-family: inherit;
        }
        .nims-faq-question {
          font-size: 0.9rem;
          font-weight: 700;
          color: #0f172a;
          line-height: 1.38;
        }
        .nims-faq-chevron-btn {
          width: 26px;
          height: 26px;
          border-radius: 9999px;
          background: #f1f5f9;
          color: #475569;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
        }
        .nims-faq-chevron-btn.is-open {
          transform: rotate(180deg);
          background: #fef2f2;
          color: #bd171c;
        }
        .nims-faq-answer-wrap {
          padding: 0 1rem 0.85rem 1rem;
          border-top: 1px solid #f1f5f9;
        }
        .nims-faq-answer {
          margin: 0.65rem 0 0 0;
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.55;
        }
        @media (max-width: 640px) {
          .nims-faq-section {
            padding: 1.75rem 0;
          }
          .nims-faq-header {
            align-items: flex-start;
            gap: 0.65rem;
            margin-bottom: 0.95rem;
          }
          .nims-faq-icon-box {
            width: 32px;
            height: 32px;
            margin-top: 0.12rem;
          }
          .nims-faq-heading {
            font-size: 1.12rem;
            line-height: 1.25;
          }
          .nims-faq-subtitle {
            font-size: 0.78rem;
          }
          .nims-faq-trigger {
            padding: 0.72rem 0.85rem;
            gap: 0.6rem;
          }
          .nims-faq-question {
            font-size: 0.85rem;
          }
          .nims-faq-answer-wrap {
            padding: 0 0.85rem 0.8rem 0.85rem;
          }
          .nims-faq-answer {
            font-size: 0.82rem;
            margin-top: 0.55rem;
          }
        }
      `}</style>
    </section>
  );
}
