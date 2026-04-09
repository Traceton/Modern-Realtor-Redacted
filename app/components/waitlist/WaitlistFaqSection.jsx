import { Disclosure } from "@headlessui/react";
import { MinusSmallIcon, PlusSmallIcon } from "@heroicons/react/24/outline";

const faqs = [
  {
    question: "How does it work?",
    answer:
      "We give home buyers and sellers a market advantage by introducing multiple realtors to compete for their business. Encouraging the best service at the best price.",
  },
  {
    question:
      "What is the point of saving just a small percentage of commission?",
    answer:
      "A small percentage of a home's sale price can be a significant amount of money. And realtor commissions are paid right at closing, so we save you money from the very start.",
  },
  {
    question: "Why would real estate agents want to do this?",
    answer:
      "We match realtors with clients who are ready to buy or sell. While they may make less per transaction, they can make up for it with volume. Additionally, We give realtors a chance to make sure they are the best fit for the client.",
  },
  {
    question: "How does The Modern Realtor make money?",
    answer:
      "We charge realtors a small fee to be part of our network. We also charge a small fee to clients who use our service. We are not paid by any realtor or client to promote their services. We are a neutral party that helps both sides of the transaction.",
  },
];

export default function WaitlistFaqSection() {
  return (
    <div className="bg-gray-900 pb-24">
      <div className="mx-auto max-w-8xl px-3 py-12 sm:py-16 lg:px-8 lg:py-2">
        <div className="mx-auto max-w-4xl divide-y divide-white/10">
          <h2 className="text-3xl font-bold leading-10 tracking-tight text-white">
            Frequently asked questions
          </h2>
          <dl className="mt-10 space-y-6 divide-y divide-white/10">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.question} className="pt-6">
                {({ open }) => (
                  <>
                    <dt>
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-white">
                        <span className="text-base font-semibold leading-7">
                          {faq.question}
                        </span>
                        <span className="ml-6 flex h-7 items-center">
                          {open ? (
                            <MinusSmallIcon
                              className="h-6 w-6"
                              aria-hidden="true"
                            />
                          ) : (
                            <PlusSmallIcon
                              className="h-6 w-6"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <Disclosure.Panel as="dd" className="mt-2 pr-12">
                      <p className="text-base leading-7 text-gray-300">
                        {faq.answer}
                      </p>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
