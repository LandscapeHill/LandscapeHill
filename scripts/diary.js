// ============================================================
//  diary.js  —  Farm Diary "Database"
//  
//  HOW TO ADD A NEW ENTRY:
//  Copy one object from the array below, paste it in yearly section
//  and fill in the details. The page rebuilds itself
//  automatically — no HTML editing needed.
//
//  FIELDS:
//    date        — display string shown above the photo
//                  e.g. "March 2025"
//    year        — numeric year
//    month       — numeric month (1–12)
//    image       — path to photo relative to the HTML file
//    alt         — alt text for the image (accessibility)
//    description — caption shown below the photo
//    tags        — one or more of: "garlic", "lemons", "hill"
//                  ("hill" = Life on the Hill: weather, reveg, building,
//                  markets, animals, anything not a crop). Drives the filter
//                  buttons. e.g. tags: ["garlic", "hill"]
//    seq         — orders entries that share a month chronologically
//                  (1 = earliest); the order flips with the Oldest/Newest switch
// ============================================================


const diaryEntries = [

// ============================= 2026 ===============================


{
date: "December 2026",
year: 2026,
month: 12,
seq: 5,
image: "../images/diary/2026/December5.jpg",
alt: "Two garlic plaits on the grass: a purple-cloved Early Purple Turban and a white White Crookneck",
description: "The first plaits of the 2026 season - an Early Purple Turban and a White Crookneck.",
tags: ["garlic"]
},

{
date: "December 2026",
year: 2026,
month: 12,
seq: 4,
image: "../images/diary/2026/December4.jpg",
alt: "The front paddock from the road four years after planting: young eucalypts and wattles above long grass",
description: "The front paddock from the road, four years after the working bees - compare the September 2022 photo.",
tags: ["hill"]
},

{
date: "December 2026",
year: 2026,
month: 12,
seq: 1,
image: "../images/diary/2026/December1.jpg",
alt: "The first lemons and grafted lemon trees for sale on the stall at Flemington farmers market",
description: "The first lemons from the orchard on the stall at Flemington market, alongside grafted trees for sale.",
tags: ["lemons", "hill"]
},

{
date: "December 2026",
year: 2026,
month: 12,
seq: 3,
image: "../images/diary/2026/December3.jpg",
alt: "Cleared ground where the old pine plantation stood, with the remaining pines and the ranges behind",
description: "Cleared ground where the pines stood - the view opens up towards the ranges.",
tags: ["hill"]
},

{
date: "December 2026",
year: 2026,
month: 12,
seq: 2,
image: "../images/diary/2026/December2.jpg",
alt: "Stacks of pine logs along the farm track after clearing the old plantation",
description: "The old pine plantation comes down - log stacks along the track.",
tags: ["hill"]
},

{
date: "November 2026",
year: 2026,
month: 11,
seq: 2,
image: "../images/diary/2026/November2.jpg",
alt: "The shed filling up - 2026 crop curing on the racks",
description: "The shed filling up - 2026 crop curing on the racks.",
tags: ["garlic"]
},

{
date: "November 2026",
year: 2026,
month: 11,
seq: 1,
image: "../images/diary/2026/November1.jpg",
alt: "Start of the 2026 harvest - early turban varieties pulled and ready for drying",
description: "Start of the 2026 harvest - early turban varieties (White Crookneck and Early Purple) pulled and ready for drying.",
tags: ["garlic"]
},

{
date: "January 2026",
year: 2026,
month: 1,
seq: 3,
image: "../images/diary/2026/January3.jpg",
alt: "The Landscape Hill stall under its blue marquee at Lancefield farmers market, plaits hanging at the side",
description: "The stall set up at Lancefield farmers market - plaits hanging, bulbs on the table.",
tags: ["garlic", "hill"]
},

{
date: "January 2026",
year: 2026,
month: 1,
seq: 2,
image: "../images/diary/2026/January2.jpg",
alt: "Purple and pink aurora australis above the treeline at night",
description: "Aurora australis over the hill - a rare show in the southern sky.",
tags: ["hill"]
},

{
date: "January 2026",
year: 2026,
month: 1,
seq: 1,
image: "../images/diary/2026/January1.jpg",
alt: "Chicken with 40 cloves of garlic, just out of the oven in a blue cast-iron dish",
description: "Garlic in the kitchen - chicken with 40 cloves of garlic (the recipe is on the Suggested Recipes page).",
tags: ["garlic"]
},

// ============================= 2025 ===============================

{
date: "December 2025",
year: 2025,
month: 12,
image: "../images/diary/2025/December2.jpg",
seq: 1,
alt: "Lovely Spanish Roja harvest",
description: "Lovely Spanish Roja harvest.",
tags: ["garlic"]
},

{
date: "December 2025",
year: 2025,
month: 12,
image: "../images/diary/2025/December1.jpg",
seq: 2,
alt: "White crookneck plaits ready for December 2025 market",
description: "White crookneck plaits ready for December 2025 market.",
tags: ["garlic"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November3.jpg",
seq: 3,
alt: "Curing the early turbans (White Crookneck)",
description: "Curing the early turbans (White Crookneck).",
tags: ["garlic"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November2.jpg",
seq: 2,
alt: "Pulling turbans at start of harvest",
description: "Pulling turbans at start of harvest.",
tags: ["garlic"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November1.jpg",
seq: 1,
alt: "Everything looking good just before harvest",
description: "Everything looking good just before harvest.",
tags: ["garlic"]
},

{
date: "March 2025",
year: 2025,
month: 3,
seq: 1,
image: "../images/diary/2025/March1.jpg",
alt: "Rows of newly planted lemon trees, staked and mulched with straw",
description: "The lemon orchard grows - 50 more trees planted, staked and mulched.",
tags: ["lemons"]
},

// ============================= 2024 ===============================

{
date: "December 2024",
year: 2024,
month: 12,
seq: 1,
image: "../images/diary/2024/December1.jpg",
alt: "Cleaning early White Crookneck turban garlic on the verandah, looking out over the valley",
description: "A room with a view - cleaning up the early White Crookneck turbans for curing in the shed.",
tags: ["garlic"]
},

{
date: "November 2024",
year: 2024,
month: 11,
seq: 1,
image: "../images/diary/2024/November1.jpg",
alt: "Pulling early turban garlic by hand, with Lexie the border collie in the row",
description: "First harvest of the early turbans - Lexie providing outstanding assistance, as always.",
tags: ["garlic"]
},

{
date: "October 2024",
year: 2024,
month: 10,
seq: 2,
image: "../images/diary/2024/October2.jpg",
alt: "A climbing rose in full bloom over the old corrugated-iron outhouse",
description: "A rose in full bloom over the old outhouse, adding some colour to the shed area.",
tags: ["hill"]
},

{
date: "October 2024",
year: 2024,
month: 10,
seq: 1,
image: "../images/diary/2024/October1.jpg",
alt: "Lilac in full purple bloom",
description: "The lilac in full bloom.",
tags: ["hill"]
},

{
date: "September 2024",
year: 2024,
month: 9,
seq: 2,
image: "../images/diary/2024/September2.jpg",
alt: "A full dam reflecting a blue sky with clouds",
description: "A full dam after good spring rains.",
tags: ["hill"]
},

{
date: "September 2024",
year: 2024,
month: 9,
seq: 1,
image: "../images/diary/2024/September1.jpg",
alt: "Rows of garlic under netting, partly weeded",
description: "Spring weeding of the garlic crop in progress.",
tags: ["garlic"]
},

{
date: "July 2024",
year: 2024,
month: 7,
seq: 3,
image: "../images/diary/2024/July3.jpg",
alt: "Waterlogged ground and standing water among tree guards in the reveg area",
description: "A very wet winter for the newest reveg area.",
tags: ["hill"]
},

{
date: "July 2024",
year: 2024,
month: 7,
seq: 2,
image: "../images/diary/2024/July2.jpg",
alt: "A white groundwater monitoring well pipe among tree guards in wet grass",
description: "The groundwater monitoring well - water sat at the surface here for about six months.",
tags: ["hill"]
},

{
date: "July 2024",
year: 2024,
month: 7,
seq: 1,
image: "../images/diary/2024/July1.jpg",
alt: "Frost-covered grass and tree guards in the front reveg area",
description: "A very frosty morning gives the newest reveg area at the front of the property a brisk start to winter.",
tags: ["hill"]
},

{
date: "June 2024",
year: 2024,
month: 6,
seq: 2,
image: "../images/diary/2024/June2.jpg",
alt: "Four people and Lexie the border collie standing on the track after planting",
description: "The 2024 garlic planting done - with a little help from family and, of course, Lexie.",
tags: ["garlic"]
},

{
date: "May 2024",
year: 2024,
month: 5,
seq: 2,
image: "../images/diary/2024/May2.jpg",
alt: "Newly planted tube stock in green guards across a paddock, hills behind",
description: "Reveg working bee number four - the outcome.",
tags: ["hill"]
},

{
date: "May 2024",
year: 2024,
month: 5,
seq: 1,
image: "../images/diary/2024/May1.jpg",
alt: "Steel frame of a shadehouse going up beside the dam and water tank",
description: "Building the shadehouse - final hardening-off for the lemon trees before they go out into the orchard.",
tags: ["lemons"]
},

{
date: "April 2024",
year: 2024,
month: 4,
seq: 2,
image: "../images/diary/2024/April2.jpg",
alt: "Rows of green tree guards in long grass with the forest behind",
description: "Reveg working bee number three - the outcome.",
tags: ["hill"]
},

{
date: "April 2024",
year: 2024,
month: 4,
seq: 1,
image: "../images/diary/2024/April1.jpg",
alt: "A Spotted Jezebel butterfly, black with white, yellow and red markings, resting on a grass stem",
description: "An awesome visitor - a Spotted Jezebel (Delias aganippe) resting in the grass.",
tags: ["hill"]
},

{
date: "March 2024",
year: 2024,
month: 3,
seq: 1,
image: "../images/diary/2024/March1.jpg",
alt: "Two quad bikes on the gravel by the shed",
description: "Inappropriate but fun transport options on the hill.",
tags: ["hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
seq: 6,
image: "../images/diary/2024/January6.jpg",
alt: "Young lemon trees in a row with a windbreak of young shrubs alongside",
description: "The first 12 lemon trees with their windbreak: Moon Lagoon (Eucalyptus latens, to 1.5 m), Manuka (Leptospermum scoparium, to 3 m) and Argyle Apple (Eucalyptus cinerea, 10 m+). A layered belt that filters the wind rather than trying to block it completely.",
tags: ["lemons"]
},

{
date: "January 2024",
year: 2024,
month: 1,
seq: 5,
image: "../images/diary/2024/January5.jpg",
alt: "Planting a row of windbreak shrubs beside the young lemon trees",
description: "Planting the windbreak to shelter the next lemon planting from the chilly east and south winds off the ranges and up the valley.",
tags: ["lemons", "hill"]
},

{
date: "June 2024",
year: 2024,
month: 6,
seq: 1,
image: "../images/diary/2024/June.jpg",
alt: "Finished planting and mulching the 2024 crop",
description: "Finished planting and mulching the 2024 crop with help from the family (minimal assistance from our 4-legged partner Lexie).",
tags: ["garlic"]
},

{
date: "February 2024",
year: 2024,
month: 2,
image: "../images/diary/2024/February1.jpg",
seq: 1,
alt: "Tallarook Market February 2024",
description: "Tallarook Market February 2024.",
tags: ["garlic"]
},

{
date: "February 2024",
year: 2024,
month: 2,
image: "../images/diary/2024/February2.jpg",
seq: 2,
alt: "Seymour Market February 2024 (+ excess veggies from the garden)",
description: "Seymour Market February 2024 (+ excess veggies from the garden).",
tags: ["garlic"]
},

{
date: "January 2024",
year: 2024,
month: 1,
seq: 4,
image: "../images/diary/2024/January_road.jpg",
alt: "Ennis Road under floodwater",
description: "There goes Ennis Road for the next month!",
tags: ["hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
seq: 3,
image: "../images/diary/2024/January_dam.jpg",
alt: "The dam overflowing",
description: "Dam overflowing - not something we have ever seen before.",
tags: ["hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
image: "../images/diary/2024/02.jpg",
seq: 2,
alt: "A river instead of the track! Lexie is loving it",
description: "A river instead of the track! Lexie is loving it.",
tags: ["hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
image: "../images/diary/2024/January.jpg",
seq: 1,
alt: "Double rainbow after 300mm rain in a day at start of January",
description: "Double rainbow after 300mm rain in a day at start of January.",
tags: ["hill"]
},

// ============================= 2023 ===============================

{
date: "August 2023",
year: 2023,
month: 8,
image: "../images/diary/2023/August.png",
alt: "Lemon orchard enclosure plan",
description: "Time for a real fence! The orchard enclosure plan - about 66 metres of fence on the west and south sides, 116 metres on the east, and four gates.",
tags: ["lemons"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December3.jpg",
seq: 1,
alt: "Panic harvest of silverskins before forecast torrential rain at end of December 2023",
description: "Panic harvest of silverskins before forecast torrential rain at end of December 2023.",
tags: ["garlic"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December2.jpg",
seq: 5,
alt: "First Tallarook Market in December 2023 - a learning experience!",
description: "First Tallarook Market in December 2023 - a learning experience!",
tags: ["garlic", "hill"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December1.jpg",
seq: 4,
alt: "Prepping for our first market",
description: "Prepping for our first market.",
tags: ["garlic"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/01.jpg",
seq: 2,
alt: "Drying the 2023 crop - garlic shed not quite finished!",
description: "Drying the 2023 crop - garlic shed not quite finished!",
tags: ["garlic"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/02.jpg",
seq: 3,
alt: "First plaits!!",
description: "First plaits!!",
tags: ["garlic"]
},

// ============================= 2022 ===============================

{
date: "September 2022",
year: 2022,
month: 9,
image: "../images/diary/2022/September2.jpg",
seq: 2,
alt: "Rows of tree guards across the front paddock after the second revegetation working bee",
description: "Second revegetation working bee done - the front paddock planted with indigenous trees and shrubs, with a lot of help from friends and family.",
tags: ["hill"]
},

{
date: "September 2022",
year: 2022,
month: 9,
image: "../images/diary/2022/September1.jpg",
seq: 1,
alt: "The bare front paddock before revegetation",
description: "The front paddock on the morning of our second revegetation working bee - the 'before' photo.",
tags: ["hill"]
},

{
date: "November 2022",
year: 2022,
month: 11,
image: "../images/diary/2022/November2.jpg",
seq: 2,
alt: "A temporary fence around the young orchard",
description: "A temporary fence to keep out the critters.",
tags: ["lemons"]
},

{
date: "November 2022",
year: 2022,
month: 11,
image: "../images/diary/2022/November1.jpg",
seq: 1,
alt: "First planting of the lemon orchard",
description: "First planting, to identify the varieties suited to the area - three lemon scions (Meyer, Fino and Lemonaria 8A) on four rootstocks (Swingle Citrumelo, Sweet Orange, Flying Dragon and Cleopatra Mandarin), plus Eureka on Sweet Orange and Cleopatra Mandarin. Once a scientist, always a scientist.",
tags: ["lemons"]
},

// ============================= 2021 ===============================

{
date: "October 2021",
year: 2021,
month: 10,
image: "../images/diary/2021/October1.jpg",
seq: 1,
alt: "Prospective lemon grove site",
description: "Prospective lemon grove site - some clean-up required.",
tags: ["lemons"]
},

{
date: "October 2021",
year: 2021,
month: 10,
image: "../images/diary/2021/October2.jpg",
seq: 2,
alt: "Clean-up in progress",
description: "Clean-up in progress, with Lexie helping to 'collect' sticks.",
tags: ["lemons"]
},

{
date: "October 2021",
year: 2021,
month: 10,
image: "../images/diary/2021/October3_layout.jpg",
seq: 3,
alt: "Ready to lay out the orchard and windbreak",
description: "Ready to lay out the orchard and windbreak.",
tags: ["lemons"]
},

// ============================= 2020 ===============================

// ============================= 2019 ===============================

{
date: "October 2019",
year: 2019,
month: 10,
image: "../images/diary/2019/October.JPG",
alt: "Protection for the first crop",
description: "Protection for the first crop.",
tags: ["garlic"]
},

{
date: "May 2019",
year: 2019,
month: 5,
image: "../images/diary/2019/May.JPG",
alt: "Prepping for the first planting",
description: "Prepping for the first planting.",
tags: ["garlic"]
}

];



const timeline = document.getElementById("timeline");
const yearNav = document.getElementById("yearNav");
const filterBar = document.getElementById("diaryFilters");

/* CATEGORIES — button label and the tag it filters on */

const categories = [
  { tag: "all",     label: "All" },
  { tag: "garlic",  label: "Garlic" },
  { tag: "lemons",  label: "Lemons" },
  { tag: "hill",    label: "Life on the Hill" }
];

const tagLabel = {};
categories.forEach(c => tagLabel[c.tag] = c.label);

let activeTag = "all";
let newestFirst = true;
let shownEntries = [];   // entries with photos, in displayed order (set by buildPage; used by the viewer)


/* FILTER BUTTONS */

categories.forEach(c => {
  const btn = document.createElement("button");
  btn.className = "filter-btn" + (c.tag === activeTag ? " active" : "");
  btn.innerText = c.label;
  btn.dataset.tag = c.tag;
  btn.addEventListener("click", () => {
    activeTag = c.tag;
    document.querySelectorAll(".filter-btn").forEach(b =>
      b.classList.toggle("active", b.dataset.tag === activeTag));
    buildPage();
  });
  filterBar.appendChild(btn);
});

const orderBtn = document.createElement("button");
orderBtn.className = "filter-btn order-btn";
orderBtn.innerText = "Oldest first";
orderBtn.title = "Switch the order of the entries";
orderBtn.addEventListener("click", () => {
  newestFirst = !newestFirst;
  orderBtn.innerText = newestFirst ? "Oldest first" : "Newest first";
  buildPage();
});
filterBar.appendChild(orderBtn);


/* BUILD PAGE (re-run whenever the filter changes) */

function entryTags(entry){
  return (entry.tags && entry.tags.length) ? entry.tags : ["garlic"];
}

function buildPage(){

  timeline.innerHTML = "";
  yearNav.innerHTML = "";

  const shown = diaryEntries.filter(e =>
    activeTag === "all" || entryTags(e).includes(activeTag));
  shownEntries = [];

  /* group by year */
  const grouped = {};
  shown.forEach(entry => {
    if(!grouped[entry.year]) grouped[entry.year] = [];
    grouped[entry.year].push(entry);
  });

  if(shown.length === 0){
    timeline.innerHTML = '<p class="no-entries">No entries in this category yet.</p>';
    return;
  }

  const dir = newestFirst ? -1 : 1;
  Object.keys(grouped).sort((a,b)=>(a-b)*dir).forEach(year => {

    const yearHeader = document.createElement("div");
    yearHeader.className = "year-header";
    yearHeader.id = "year-"+year;
    yearHeader.innerText = year;
    timeline.appendChild(yearHeader);

    const link = document.createElement("a");
    link.href = "#year-"+year;
    link.innerText = year;
    yearNav.appendChild(link);

    /* by month, then by seq within a month (1 = earliest); both follow
       the chosen direction, so Newest-first is the exact mirror of Oldest-first */
    grouped[year].sort((a,b)=>
      ((a.month-b.month) || ((a.seq||0)-(b.seq||0))) * dir
    ).forEach(entry => {

      const item = document.createElement("div");
      item.className = "timeline-item";

      const idx = shownEntries.length;
      if (entry.image) shownEntries.push(entry);
      const img = entry.image
        ? `<img src="${entry.image}" alt="${entry.alt}" class="timeline-image" data-index="${idx}" loading="lazy" title="Click to view larger">`
        : `<div class="timeline-image">No Image</div>`;

      const labels = entryTags(entry)
        .map(t => `<span class="tag tag-${t}">${tagLabel[t] || t}</span>`)
        .join("");

      item.innerHTML = `
        <div class="timeline-head">
          <div class="timeline-date">${entry.date}</div>
          <div class="timeline-tags">${labels}</div>
        </div>
        ${img}
        <div class="timeline-text">${entry.description}</div>
      `;

      timeline.appendChild(item);
    });
  });

  /* smooth scroll for the year links */
  document.querySelectorAll('#yearNav a').forEach(anchor=>{
    anchor.addEventListener("click",function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({behavior:"smooth"});
    });
  });
}

buildPage();



/* IMAGE MODAL — click a photo to open; zoom, step through the sequence, or play a slideshow */

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const modalStage = document.getElementById("modalStage");
const modalCaption = document.getElementById("modalCaption");
const modalCounter = document.getElementById("modalCounter");
const playBtn = document.getElementById("modalPlay");

let current = 0;
let zoom = 1;
let slideTimer = null;
const SLIDE_MS = 4000;

function openModal(index){
  current = index;
  showCurrent();
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function showCurrent(){
  const e = shownEntries[current];
  modalImg.src = e.image;
  modalImg.alt = e.alt || "";
  modalCaption.innerText = e.date + " — " + e.description;
  modalCounter.innerText = (current + 1) + " / " + shownEntries.length;
  setZoom(1);
}

function closeViewer(){
  stopSlideshow();
  modal.style.display = "none";
  document.body.style.overflow = "";
}

function step(delta){
  const n = shownEntries.length;
  current = (current + delta + n) % n;
  showCurrent();
}

/* zoom and pan — the image is moved with translate/scale, so any part of a
   zoomed photo can be reached; a drag never counts as a click */
let panX = 0, panY = 0;

function applyTransform(){
  modalImg.style.transform = "translate(" + panX + "px, " + panY + "px) scale(" + zoom + ")";
  modalImg.style.cursor = zoom > 1 ? "grab" : "zoom-in";
}

function clampPan(){
  /* keep the photo covering the stage: no dragging it off into empty space */
  const r = modalImg.getBoundingClientRect();           // current (scaled) size
  const w = r.width / zoom, h = r.height / zoom;        // unscaled size
  const sw = modalStage.clientWidth, sh = modalStage.clientHeight;
  const maxX = Math.max(0, (w * zoom - sw) / 2 + 0), maxY = Math.max(0, (h * zoom - sh) / 2 + 0);
  panX = Math.min(maxX, Math.max(-maxX, panX));
  panY = Math.min(maxY, Math.max(-maxY, panY));
}

function setZoom(z, cx, cy){
  const old = zoom;
  zoom = Math.min(4, Math.max(1, z));
  if (zoom === 1){ panX = 0; panY = 0; }
  else if (cx !== undefined){
    /* zoom about the pointer: keep the point under the cursor fixed */
    const r = modalStage.getBoundingClientRect();
    const px = cx - (r.left + r.width / 2), py = cy - (r.top + r.height / 2);
    panX = px - (px - panX) * (zoom / old);
    panY = py - (py - panY) * (zoom / old);
  }
  applyTransform();
  clampPan(); applyTransform();
}

document.getElementById("modalZoomIn").onclick  = ev => { ev.stopPropagation(); setZoom(zoom + 0.5); };
document.getElementById("modalZoomOut").onclick = ev => { ev.stopPropagation(); setZoom(zoom - 0.5); };

modalStage.addEventListener("wheel", ev => {
  if (modal.style.display !== "flex") return;
  ev.preventDefault();
  setZoom(zoom + (ev.deltaY < 0 ? 0.25 : -0.25), ev.clientX, ev.clientY);
}, { passive: false });

/* mouse: drag to pan when zoomed; a plain click (no movement) toggles 1x / 2x */
let dragging = false, moved = false, dragX = 0, dragY = 0, panX0 = 0, panY0 = 0;

modalImg.addEventListener("mousedown", ev => {
  if (ev.button !== 0) return;
  dragging = true; moved = false;
  dragX = ev.clientX; dragY = ev.clientY; panX0 = panX; panY0 = panY;
  if (zoom > 1) modalImg.style.cursor = "grabbing";
  ev.preventDefault();
});
window.addEventListener("mousemove", ev => {
  if (!dragging || zoom === 1) return;
  const dx = ev.clientX - dragX, dy = ev.clientY - dragY;
  if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
  panX = panX0 + dx; panY = panY0 + dy;
  clampPan(); applyTransform();
});
window.addEventListener("mouseup", () => {
  if (!dragging) return;
  dragging = false;
  modalImg.style.cursor = zoom > 1 ? "grab" : "zoom-in";
});
modalImg.addEventListener("click", ev => {
  ev.stopPropagation();
  if (moved){ moved = false; return; }          // end of a drag, not a click
  setZoom(zoom > 1 ? 1 : 2, ev.clientX, ev.clientY);
});
modalImg.addEventListener("dragstart", ev => ev.preventDefault());

/* touch: pinch to zoom, one-finger drag to pan when zoomed, swipe to change photo */
let pinchStart = 0, pinchZoom = 1, touchX = 0, touchY = 0, swipeX = null, touchMoved = false;

function touchDist(t){ return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
function touchMid(t){ return [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2]; }

modalStage.addEventListener("touchstart", ev => {
  if (ev.touches.length === 2){
    pinchStart = touchDist(ev.touches); pinchZoom = zoom; swipeX = null;
  } else if (ev.touches.length === 1){
    touchX = ev.touches[0].clientX; touchY = ev.touches[0].clientY;
    panX0 = panX; panY0 = panY; touchMoved = false;
    swipeX = zoom === 1 ? touchX : null;
  }
}, { passive: true });

modalStage.addEventListener("touchmove", ev => {
  if (ev.touches.length === 2 && pinchStart){
    ev.preventDefault();
    const m = touchMid(ev.touches);
    setZoom(pinchZoom * touchDist(ev.touches) / pinchStart, m[0], m[1]);
  } else if (ev.touches.length === 1 && zoom > 1){
    ev.preventDefault();
    touchMoved = true;
    panX = panX0 + (ev.touches[0].clientX - touchX);
    panY = panY0 + (ev.touches[0].clientY - touchY);
    clampPan(); applyTransform();
  }
}, { passive: false });

modalStage.addEventListener("touchend", ev => {
  if (ev.touches.length === 0 && swipeX !== null && zoom === 1){
    const dx = ev.changedTouches[0].clientX - swipeX;
    if (Math.abs(dx) > 60){ stopSlideshow(); step(dx < 0 ? 1 : -1); }
  }
  if (ev.touches.length < 2) pinchStart = 0;
  if (ev.touches.length === 0){ swipeX = null; if (touchMoved) moved = true; }
}, { passive: true });

/* slideshow */
function startSlideshow(){
  if (shownEntries.length < 2) return;
  slideTimer = setInterval(() => step(1), SLIDE_MS);
  playBtn.innerHTML = "&#10074;&#10074; Pause";
  playBtn.classList.add("playing");
}
function stopSlideshow(){
  if (slideTimer){ clearInterval(slideTimer); slideTimer = null; }
  playBtn.innerHTML = "&#9654; Slideshow";
  playBtn.classList.remove("playing");
}
playBtn.onclick = ev => { ev.stopPropagation(); slideTimer ? stopSlideshow() : startSlideshow(); };

/* navigation */
document.getElementById("modalPrev").onclick = ev => { ev.stopPropagation(); stopSlideshow(); step(-1); };
document.getElementById("modalNext").onclick = ev => { ev.stopPropagation(); stopSlideshow(); step(1); };
document.getElementById("closeModal").onclick = ev => { ev.stopPropagation(); closeViewer(); };
modal.addEventListener("click", ev => { if (ev.target === modal || ev.target === modalStage) closeViewer(); });

document.addEventListener("keydown", ev => {
  if (modal.style.display !== "flex") return;
  switch (ev.key){
    case "Escape": closeViewer(); break;
    case "ArrowRight": stopSlideshow(); step(1); break;
    case "ArrowLeft": stopSlideshow(); step(-1); break;
    case " ": ev.preventDefault(); slideTimer ? stopSlideshow() : startSlideshow(); break;
    case "+": case "=": setZoom(zoom + 0.5); break;
    case "-": setZoom(zoom - 0.5); break;
  }
});

/* open from a timeline photo */
document.addEventListener("click", e => {
  if (e.target.classList.contains("timeline-image") && e.target.dataset.index !== undefined){
    openModal(Number(e.target.dataset.index));
  }
});
