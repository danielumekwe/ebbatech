// Lets the catalogue dialog, the Rack Finder and page links hand a selection to the
// enquiry form (the original app.mjs `prefillEnquiry`), and lets links change the catalogue filter.
export const ENQUIRE_EVENT = "ebbatech:enquire";
export const FILTER_EVENT = "ebbatech:filter";

export type EnquireDetail = { interest: string; context?: string };

export function requestEnquiry(interest: string, context = "") {
  window.dispatchEvent(new CustomEvent<EnquireDetail>(ENQUIRE_EVENT, { detail: { interest, context } }));
}

export function requestFilter(filter: string) {
  window.dispatchEvent(new CustomEvent<string>(FILTER_EVENT, { detail: filter }));
}
