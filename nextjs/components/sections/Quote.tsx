import QuoteBuilder from '@/components/ui/QuoteBuilder';

/** quote: price calculator: job options on the left, a live job ticket with total, unit price and turnaround, and a Send this ticket email button */
export default function Quote() {
  return (
    <section id="quote" className="quote" data-8b-section="quote" aria-labelledby="quote-title">
      <div className="wrap grid quote__grid">
        <div className="quote__head">
          <h2 id="quote-title" className="m-text-2" data-8b-motion="register">Price a run.</h2>
          <p className="m-text-5">Set the job and the ticket prices it as you go. These are our real rates; the quote we send back will match.</p>
        </div>
        <QuoteBuilder />
      </div>
    </section>
  );
}
