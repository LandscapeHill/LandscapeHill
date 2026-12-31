// ============================================================
//  WHAT'S ON THE STALL — edit this file to change availability.
//  Each variety lists the months it is normally on the stall as [from, to]
//  (1 = January ... 12 = December; a range may wrap over New Year).
//  The badges on Garlic Types and the "Now on the stall" line on the home
//  page are worked out from today's date, so nothing else needs changing
//  through the season. Set "sale": "sold out" on a variety to override.
// ============================================================

const garlicSeason = [
  { name: "White Crookneck",  type: "Turban",                 months: [[11, 1]] },
  { name: "Early Purple Turban", type: "Turban",              months: [[11, 1]] },
  { name: "Red Toch",         type: "Artichoke",              months: [[2, 4]] },
  { name: "Spanish Roja",     type: "Artichoke",              months: [[2, 4]] },
  { name: "Perhonnen",        type: "Marbled x Purple Stripe", months: [[2, 4]] },
  { name: "Landscape Purple", type: "Purple Stripe",          months: [[2, 4]] },
  { name: "Silver Lady",      type: "Silverskin",             months: [[5, 10]] }
  // Varieties not listed here get no badge.
];

const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function inRange(m, [a, b]) { return a <= b ? (m >= a && m <= b) : (m >= a || m <= b); }

// Returns { state, label } for a variety given today's month.
function seasonState(v, month) {
  if (v.sale) return { state: v.sale.replace(/\s+/g, "-"), label: v.sale };
  if (v.months.some(r => inRange(month, r))) return { state: "available", label: "on the stall now" };
  // next start month after today
  let best = null;
  v.months.forEach(([a]) => { const d = (a - month + 12) % 12 || 12; if (best === null || d < best.d) best = { d, a }; });
  return { state: "later", label: "from " + monthNames[best.a - 1] };
}

function nowOnStall(month) {
  return garlicSeason.filter(v => seasonState(v, month).state === "available").map(v => v.name);
}
