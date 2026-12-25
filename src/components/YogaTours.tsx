import React from 'react';

type TourProps = {
  startDate: string;
  endDate: string;
  earlyBirdPrice: number;
  regularPrice: number;
  depositAmount: number;
  earlyBirdDeadline: string;
};

const TourCard = ({ 
  startDate, 
  endDate, 
  earlyBirdPrice, 
  regularPrice, 
  depositAmount, 
  earlyBirdDeadline 
}: TourProps) => (
  <div className="border border-yellow-600/20 rounded-lg p-8 mb-12 hover:border-yellow-600/40 transition-colors bg-white/80">
    <h3 className="text-2xl font-serif text-yellow-600 mb-4">{startDate} to {endDate}</h3>
    <p className="text-gray-700 mb-6">
      This tour will have a Prana flow and Ayurveda focus as we delve deeper into the roots of yoga in India. 
      The tour will start in Chennai and end in Cochin.
    </p>
    <div className="space-y-2 text-gray-700 mb-6">
      <p>${earlyBirdPrice} if paid in full by {earlyBirdDeadline}.</p>
      <p>${regularPrice} after {earlyBirdDeadline}.</p>
      <p>${depositAmount} deposit to hold your spot (limited spots)</p>
      <p className="text-sm italic">*Tour includes airport transfers, accommodation, transport and airfare within India and most meals. Does not include airfare to India</p>
    </div>
    <button className="bg-yellow-600 text-white px-6 py-2 rounded-full font-medium hover:bg-yellow-700 transition-colors">
      Book Now
    </button>
  </div>
);

export const YogaTours = () => {
  return (
    <section id="yoga-tours" className="px-4">
      <div className="max-w-7xl mx-auto">
        <article className="grid md:grid-cols-2 overflow-hidden rounded-xl border border-yellow-600/30 bg-white shadow-lg mb-12">
          <a href="https://goayogafestival.com" className="block min-h-[260px]">
            <img src="https://goayogafestival.com/assets/hero.jpg" alt="Yoga participants resting together in the open-air shala at Shiva Yoga Arambol" className="w-full h-full object-cover" />
          </a>
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="text-sm uppercase tracking-widest font-semibold text-yellow-700 mb-3">Featured event · 23–24 January 2027</p>
            <h2 className="text-4xl md:text-5xl font-serif text-yellow-700 mb-4">Goa Yoga Festival</h2>
            <p className="text-lg font-medium text-gray-800 mb-4">Shiva Yoga Arambol · North Goa, India</p>
            <p className="text-gray-700 mb-4">Two days of yoga, meditation, live music, ecstatic dance, kirtan and a drum circle. Open to all levels of experience.</p>
            <p className="text-sm text-gray-600 mb-6">Hosted by Gheranda Institute and Shiva Yoga Arambol.</p>
            <a href="https://goayogafestival.com" className="self-start inline-block bg-yellow-600 text-white px-7 py-3 rounded-full font-medium hover:bg-yellow-700 transition-colors">
              Explore the Festival &amp; Get Tickets
            </a>
          </div>
        </article>
        <TourCard
          startDate="Jan 21st"
          endDate="Feb 3rd"
          earlyBirdPrice={2450}
          regularPrice={2750}
          depositAmount={300}
          earlyBirdDeadline="October 1st"
        />
        
        <TourCard
          startDate="Feb 4th"
          endDate="Feb 17th"
          earlyBirdPrice={2450}
          regularPrice={2750}
          depositAmount={300}
          earlyBirdDeadline="November 1st"
        />
      </div>
    </section>
  );
};