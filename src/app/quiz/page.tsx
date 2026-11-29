'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, Calendar } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';

interface QuizQuestion {
  id: number;
  question: string;
  options: { label: string; tag: string }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is your primary area of focus today?',
    options: [
      { label: 'Deep facial skincare & radiance', tag: 'skin' },
      { label: 'Hair nourishment, spa & cut', tag: 'hair' },
      { label: 'Bridal preparation or festive glam', tag: 'bridal' },
      { label: 'Stress relief, decompressing & meditation', tag: 'wellness' },
    ],
  },
  {
    id: 2,
    question: 'How would you describe your current skin or hair condition?',
    options: [
      { label: 'Dull, dry or tired from Kolkata pollution', tag: 'dry' },
      { label: 'Prone to breakouts, oiliness & clogged pores', tag: 'oil' },
      { label: 'Frizzy, rough hair needing moisture restoration', tag: 'frizz' },
      { label: 'Emotionally strained and needing pure mental stillness', tag: 'stress' },
    ],
  },
  {
    id: 3,
    question: 'What type of formulation do you feel most comfortable with?',
    options: [
      { label: '100% Herbal & Pure Botanical Aromatherapy (Aroma Wonder)', tag: 'herbal' },
      { label: 'Advanced clinical machine facials (Kanpeki Hydra)', tag: 'clinical' },
      { label: 'Royal Ayurvedic traditional treatments (Shahnaz Husain Gold)', tag: 'ayurvedic' },
      { label: 'Gentle holistic wellness sessions (Yoga & Pranayama)', tag: 'yoga' },
    ],
  },
];

export default function BeautyQuizPage() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<any | null>(null);

  const handleSelectOption = (tag: string) => {
    const updated = [...answers, tag];
    setAnswers(updated);

    if (currentQIndex + 1 < QUESTIONS.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      // Calculate recommendation
      calculateRecommendation(updated);
    }
  };

  const calculateRecommendation = (selectedTags: string[]) => {
    if (selectedTags.includes('bridal')) {
      setResult({
        serviceName: 'Royal Bengali Bridal Makeover & Draping',
        category: 'Bridal Studio',
        description:
          'Based on your focus on wedding beauty, our signature 16-hour HD bridal service with delicate Chandan artistry and Banarasi pleating is the quintessential match.',
        ctaLink: '/bridal',
      });
    } else if (selectedTags.includes('wellness') || selectedTags.includes('stress')) {
      setResult({
        serviceName: '"Know Yourself" Holistic Life Counselling & Guided Yoga',
        category: 'Holistic Wellness',
        description:
          'Your answers indicate a need for restorative decompression. We recommend our confidential self-discovery session paired with calming breathwork.',
        ctaLink: '/wellness',
      });
    } else if (selectedTags.includes('hair') || selectedTags.includes('frizz')) {
      setResult({
        serviceName: 'Aroma Botanical Nourishing Hair Spa',
        category: 'Hair Care & Styling',
        description:
          'Deep steam therapy and cold-pressed essential oils custom-blended by Aroma Wonder to revive humidity-stressed, frizzy Kolkata hair.',
        ctaLink: '/services/botanical-nourishing-hair-spa',
      });
    } else if (selectedTags.includes('clinical') || selectedTags.includes('oil')) {
      setResult({
        serviceName: 'Kanpeki Advanced Hydra Machine Facial',
        category: 'Skin & Facial Treatments',
        description:
          'Vortex suction technology delivering deep pore extraction and clinical antioxidant infusion for instantaneous glass-skin glow.',
        ctaLink: '/services/kanpeki-hydra-machine-facial',
      });
    } else {
      setResult({
        serviceName: 'Aroma Wonder Signature Botanical Facial',
        category: 'Skin & Facial Treatments',
        description:
          'Our proprietary in-house herbal aromatherapy facial blended with wild turmeric, saffron, and lavender to restore radiant skin.',
        ctaLink: '/services/aroma-wonder-signature-facial',
      });
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="bg-pink-bg min-h-screen py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Interactive Discovery"
          title="Beauty & Wellness Consultation Quiz"
          description="Answer 3 simple questions to receive a personalized salon treatment recommendation crafted for your lifestyle."
        />

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-pink-rose/50 shadow-luxury">
          {!result ? (
            <div>
              <div className="flex justify-between items-center pb-4 mb-6 border-b border-pink-rose/40 text-xs text-muted-foreground font-semibold">
                <span>
                  Question {currentQIndex + 1} of {QUESTIONS.length}
                </span>
                <span className="text-pink-deep font-semibold">New Shringer Consultation</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-pink-burgundy mb-6">
                {QUESTIONS[currentQIndex].question}
              </h3>

              <div className="space-y-3">
                {QUESTIONS[currentQIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt.tag)}
                    className="w-full text-left p-4 rounded-2xl border border-pink-rose/40 bg-white hover:border-pink-primary hover:bg-pink-blush/50 shadow-sm transition-all text-xs sm:text-sm font-semibold text-pink-burgundy flex items-center justify-between group"
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="w-4 h-4 text-pink-primary group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>

              <div className="mt-8 pt-4 border-t border-pink-rose/40 flex justify-between items-center text-xs text-muted-foreground">
                <span>Safe & non-diagnostic guidance</span>
                {currentQIndex > 0 && (
                  <button
                    onClick={handleRestart}
                    className="text-pink-burgundy hover:text-pink-primary flex items-center gap-1 font-semibold"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Start Over</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-pink-blush/80 border border-pink-rose/40 text-pink-primary flex items-center justify-center mx-auto shadow-sm">
                <Sparkles className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-pink-deep">
                  Personalized Recommendation
                </span>
                <h3 className="font-serif text-3xl font-bold text-pink-burgundy mt-1">
                  {result.serviceName}
                </h3>
                <span className="text-xs text-pink-burgundy bg-pink-blush px-3.5 py-1 rounded-full border border-pink-rose/50 inline-block mt-2 font-medium">
                  {result.category}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
                {result.description}
              </p>

              <div className="p-4 bg-pink-blush/50 rounded-2xl border border-pink-rose/40 text-[11px] text-pink-burgundy text-left max-w-md mx-auto">
                <strong>Disclaimer:</strong> This consultation questionnaire is for informational beauty recommendations only and does not constitute medical or dermatological advice.
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href={`/book?service=${encodeURIComponent(result.serviceName)}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pink-primary hover:bg-pink-deep text-pink-dark hover:text-white px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-luxury transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Recommended Treatment</span>
                </Link>

                <button
                  onClick={handleRestart}
                  className="w-full sm:w-auto inline-flex items-center justify-center border border-pink-rose/40 hover:bg-pink-blush text-pink-burgundy px-6 py-3.5 rounded-full text-xs sm:text-sm font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
