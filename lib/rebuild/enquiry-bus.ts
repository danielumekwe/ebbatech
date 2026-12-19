// Lets the catalogue modal and the Rack Finder hand a selection to the enquiry form.
export const ENQUIRE_EVENT = "ebbatech:enquire";

export type EnquireDetail = { interest: string; context?: string };

export function requestEnquiry(interest: string, context = "") {
  window.dispatchEvent(new CustomEvent<EnquireDetail>(ENQUIRE_EVENT, { detail: { interest, context } }));
}
