// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is
// stated, so a stray extra digit can never produce a wild demo result.
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export function scoreLead({treatment,urgency,budget}){let s=0;const t={implant:40,aligner:35,pain:35,whitening:20,cleaning:15};s+=t[treatment]||0;const u={today:35,week:30,month:15,research:0};s+=u[urgency]||0;const b={ready:25,emi:15,price:0};s+=b[budget]||0;s=clampNumber(s,0,100);return{score:s,label:s>=75?'Hot':s>=45?'Warm':'Cold',next:s>=75?'Offer earliest consultation slot':s>=45?'Send fee guide, offer consultation':'Share care guide, nurture monthly'}}
export function enquiryCheck(e){return Boolean(e&&typeof e.name==='string'&&e.name.trim()&&e.name.length<=120&&typeof e.email==='string'&&e.email.length<=160&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email)&&typeof e.message==='string'&&e.message.trim()&&e.message.length<=2000)}
export const SLOTS=['Today 4:00 pm','Today 6:30 pm','Tomorrow 10:00 am','Tomorrow 12:30 pm','Tomorrow 5:00 pm','Day after 11:00 am'];
