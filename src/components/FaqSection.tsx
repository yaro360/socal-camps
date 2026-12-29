import { useState } from 'react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What are the cheapest or free youth sports programs in Pasadena and Los Angeles?",
    answer: "City of Pasadena offers $10 youth basketball, soccer, volleyball, and flag football leagues for residents and PUSD students. Los Angeles PlayLA programs are also $10 at over 88 recreation centers citywide, with fee waivers available for qualifying families (income under $91,000). Pasadena's Kennedy Pool swim team and water polo are completely free. Boys & Girls Clubs offer memberships starting at $25-75/year with 95%+ of families qualifying for financial aid."
  },
  {
    question: "When does summer camp registration open in Southern California?",
    answer: "Most summer camp registration opens between January and March. City of Pasadena PRCS camps typically open registration in March for residents (late March for non-residents). AYSO soccer registration opens May 1 for fall. Many premium camps like Rose Bowl Aquatics and L.A. Zoo Camp sell out quickly—join waitlists early. We recommend checking back in January 2027 for summer 2027 dates."
  },
  {
    question: "When does winter camp registration open?",
    answer: "Winter break camp registration typically opens in October-November. City of Pasadena winter/spring break camps open in early October for residents. Most private winter camps (Steve & Kate's, Tom Sawyer, Launch Sports) have registration open by November. City of LA winter programs at recreation centers open in early November."
  },
  {
    question: "How do I filter programs by my child's age?",
    answer: "Use our interactive directory's age filter at the top of the page. Enter your child's exact age (1-17) or click an age group button (Toddler 2-4, PreK-K 4-6, Elementary 6-10, Tween 10-13, Teen 13-17). The directory instantly shows only programs that accept your child's age range."
  },
  {
    question: "What cities are covered in this directory?",
    answer: "We cover 27 cities across Southern California: Los Angeles (including 26 LA City Rec Centers like El Sereno, Rose Hill, Lincoln Heights, and Highland Park), Pasadena, Altadena, Arcadia, Burbank, Glendale, Alhambra, La Cañada Flintridge, South Pasadena, Sierra Madre, Monrovia, San Marino, Culver City, Santa Monica, Malibu, West Hollywood, Topanga, Monterey Park, Rosemead, San Gabriel, Temple City, Thousand Oaks, Carson, Idyllwild, Running Springs, Catalina Island, and Agoura Hills. This includes city Parks & Rec departments, PlayLA, AYSO, Boys & Girls Clubs, YMCAs, private school summer academies, elite sports and arts programs, and overnight camps."
  },
  {
    question: "Are scholarships and financial aid available?",
    answer: "Yes! City of Pasadena's 'Passport to Fun' program provides scholarships for Pasadena residents and PUSD students under 18—call (626) 744-6500. Los Angeles PlayLA offers fee waivers for families earning under $91,000. Boys & Girls Clubs never turn away a child for cost—95%+ of families qualify for aid. AYSO has confidential pay-what-you-can scholarships (contact registrar@ayso13.org). Many private camps also offer need-based financial aid."
  },
  {
    question: "How is the program information verified?",
    answer: "Every program in our directory is verified against official provider sources including city recreation guides, provider websites, and direct outreach. We note the verification date and source for each program. Prices shown are the most recent published rates—many 2027 rates aren't posted yet, so we show 2026 rates and note them. Always confirm current pricing and availability with the provider before registering."
  },
  {
    question: "What types of programs are included?",
    answer: "We include day camps, sports leagues (soccer, basketball, baseball, volleyball, flag football), aquatics (swim lessons, swim team, water polo), arts & music classes, STEM/coding camps, gymnastics, martial arts, dance, theater, nature camps, overnight camps, private school summer academies, and youth development programs (Boys & Girls Clubs, teen centers). Programs range from free city leagues to premium specialty and elite camps."
  }
];

function FaqItem({ faq, isOpen, onToggle }: { faq: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-gray-200 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full py-4 px-1 flex justify-between items-start text-left hover:bg-gray-50 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
        <span className={`text-orange-500 text-xl flex-shrink-0 transition-transform ${isOpen ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      {isOpen && (
        <div className="pb-4 px-1 text-gray-600 text-sm leading-relaxed">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Common questions from parents about youth camps and sports in SoCal
        </p>
        
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
        
        <p className="text-center text-sm text-gray-500 mt-6">
          Have more questions? Check the{' '}
          <a 
            href="https://github.com/yaro360/socal-camps" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-orange-600 hover:text-orange-700"
          >
            project GitHub
          </a>
          {' '}or browse individual program details above.
        </p>
      </div>
    </section>
  );
}

export const faqsForJsonLd = faqs;
