// Lets the catalogue modal and the Rack Finder hand a selection to the enquiry form.
export const ENQUIRE_EVENT = "ebbatech:enquire";

export function requestEnquiry(interest: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: { interest } }));
}
