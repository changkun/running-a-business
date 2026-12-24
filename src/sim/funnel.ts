// One round of sales, from the first contact to the signature, and the hours it takes.
// The hours are those of the document software in case 2.
export const HOURS = { contact: 1 / 6, interview: 1, quote: 3 };
export interface Rates { interview: number; qualified: number; quote: number; close: number }
export const ROUND = { contacts: 120, rates: { interview: 0.2, qualified: 10 / 24, quote: 0.8, close: 0.5 } };
export function funnel(contacts: number, r: Rates) {
  const interviews = contacts * r.interview, qualified = interviews * r.qualified, quotes = qualified * r.quote, closed = quotes * r.close;
  const hours = contacts * HOURS.contact + interviews * HOURS.interview + quotes * HOURS.quote;
  return { stages: [contacts, interviews, qualified, quotes, closed], hours, perCustomer: hours / closed };
}
