// ============================================================
//  LEMON TREES FOR SALE — edit this file to update the home page
//
//  treesOnSale: set to false to hide the whole section (keeps the data).
//  availability codes:  "yes" = Available   "few" = Few left   "no" = Sold out
//  To change stock, edit the matrix below: one row per scion, one entry per rootstock.
// ============================================================

const treesOnSale = true;

const treePrice = "$50 each";          // e.g. "$35 each, $30 each for three or more"
const treeSize  = "5–10 litre pots, 2–3 years old";

const rootstocks = [
  { id: "fd",  name: "Flying Dragon",     note: "Dwarfing - a compact tree around 2 m, ideal for pots and small gardens; cold tolerant." },
  { id: "sc",  name: "Swingle Citrumelo", note: "Vigorous and cold tolerant; copes with heavier, wetter soils and resists root rot." },
  { id: "so",  name: "Sweet Orange",      note: "Moderate vigour with excellent fruit quality; best in well-drained soil." },
  { id: "bc",  name: "Benton Citrange",   note: "Vigorous Australian rootstock; good on heavier soils, resistant to root rot and cold hardy." },
  { id: "cm",  name: "Cleopatra Mandarin", note: "Tolerates heavier soils and some salinity; slower to come into bearing but long-lived with fine fruit." }
];

const scions = [
  { name: "Meyer",        note: "Sweeter, thin-skinned lemon; the hardiest of the four and fruits most of the year.",
    stock: { fd: "yes", sc: "yes", so: "yes", bc: "yes", cm: "yes" } },
  { name: "Fino",         note: "Spanish winter lemon - thin skin, very juicy, few seeds.",
    stock: { fd: "yes", sc: "yes", so: "yes", bc: "yes", cm: "yes" } },
  { name: "Lemonaria 8A", note: "Italian-type lemon with a strong winter crop.",
    stock: { fd: "yes", sc: "yes", so: "yes", bc: "yes", cm: "yes" } },
  { name: "Eureka",       note: "The classic true lemon - fruits year-round, best with some frost protection.",
    stock: { so: "yes", cm: "yes" } }
];

/* ------------------------------------------------------------ */

(function buildTrees(){
  const section = document.getElementById("treesSection");
  if(!section) return;
  if(!treesOnSale){ section.style.display = "none"; return; }

  const label = { yes: "Available", few: "Few left", no: "Sold out" };

  let html = '<table class="treeTable"><thead><tr><th>Scion \\ Rootstock</th>';
  rootstocks.forEach(r => html += `<th>${r.name}</th>`);
  html += '</tr></thead><tbody>';
  scions.forEach(s => {
    html += `<tr><th>${s.name}</th>`;
    rootstocks.forEach(r => {
      const v = s.stock[r.id];
      html += v ? `<td class="stock-${v}">${label[v]}</td>` : '<td class="stock-na">not grafted</td>';
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  document.getElementById("treeMatrix").innerHTML = '<div id="treeMatrixWrap">' + html + "</div><p class=\"swipeHint\">Swipe the table sideways to see all rootstocks.</p><p class=\"tableNote\">\"Not grafted\" means we have not made that combination, usually because the scion and rootstock are incompatible.</p>";

  document.getElementById("treeScionNotes").innerHTML =
    scions.map(s => `<li><strong>${s.name}</strong> - ${s.note}</li>`).join("");
  document.getElementById("treeRootstockNotes").innerHTML =
    rootstocks.map(r => `<li><strong>${r.name}</strong> - ${r.note}</li>`).join("");
  document.getElementById("treeSize").innerText = treeSize;
  document.getElementById("treePrice").innerText = treePrice;
})();
