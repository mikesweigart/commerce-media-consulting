import { bookingFaq } from "@/data/faq";

/** Native disclosure elements: keyboard and screen reader support come for free, no script needed. */
export default function BookingFAQ() {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {bookingFaq.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="t-h4 text-[1.125rem] group-hover:underline group-hover:underline-offset-4">{item.q}</h3>
            <span aria-hidden="true" className="mt-0.5 shrink-0 font-heading text-2xl leading-none text-ink">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">&minus;</span>
            </span>
          </summary>
          <p className="measure pb-6">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
