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
// ============================================================


const diaryEntries = [

// ============================= 2026 ===============================


// ============================= 2025 ===============================

{
date: "December 2025",
year: 2025,
month: 12,
image: "../images/diary/2025/December2.jpg",
alt: "Lovely Spanish Roja harvest",
description: "Lovely Spanish Roja harvest.",
tags: ["garlic"]
},

{
date: "December 2025",
year: 2025,
month: 12,
image: "../images/diary/2025/December1.jpg",
alt: "White crookneck plaits ready for December 2025 market",
description: "White crookneck plaits ready for December 2025 market.",
tags: ["garlic", "hill"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November3.jpg",
alt: "Curing the white turbans",
description: "Curing the white turbans.",
tags: ["garlic"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November2.jpg",
alt: "Pulling turbans at start of harvest",
description: "Pulling turbans at start of harvest.",
tags: ["garlic"]
},

{
date: "November 2025",
year: 2025,
month: 11,
image: "../images/diary/2025/November1.jpg",
alt: "Everything looking good just before harvest",
description: "Everything looking good just before harvest.",
tags: ["garlic"]
},

// ============================= 2024 ===============================

{
date: "June 2024",
year: 2024,
month: 6,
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
alt: "Tallarook Market February 2024",
description: "Tallarook Market February 2024.",
tags: ["garlic", "hill"]
},

{
date: "February 2024",
year: 2024,
month: 2,
image: "../images/diary/2024/February2.jpg",
alt: "Seymour Market February 2024 (+ excess veggies from the garden)",
description: "Seymour Market February 2024 (+ excess veggies from the garden).",
tags: ["garlic", "hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
image: "../images/diary/2024/02.jpg",
alt: "A river instead of the track! Lexie is loving it",
description: "A river instead of the track! Lexie is loving it.",
tags: ["hill"]
},

{
date: "January 2024",
year: 2024,
month: 1,
image: "../images/diary/2024/January.jpg",
alt: "Double rainbow after 300mm rain in a day at start of January",
description: "Double rainbow after 300mm rain in a day at start of January.",
tags: ["hill"]
},

// ============================= 2023 ===============================

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December3.jpg",
alt: "Panic harvest of silverskins before forecast torrential rain at end of December 2023",
description: "Panic harvest of silverskins before forecast torrential rain at end of December 2023.",
tags: ["garlic"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December2.jpg",
alt: "First Tallarook Market in December 2023 - a learning experience!",
description: "First Tallarook Market in December 2023 - a learning experience!",
tags: ["garlic", "hill"]
},

{
date: "December 2023",
year: 2023,
month: 12,
image: "../images/diary/2023/December1.jpg",
alt: "Prepping for our first market",
description: "Prepping for our first market.",
tags: ["garlic", "hill"]
},

{
date: "Late 2023",
year: 2023,
month: 11,
image: "../images/diary/2023/01.jpg",
alt: "Drying the 2023 crop - garlic shed not quite finished!",
description: "Drying the 2023 crop - garlic shed not quite finished!",
tags: ["garlic", "hill"]
},

{
date: "Late 2023",
year: 2023,
month: 11,
image: "../images/diary/2023/02.jpg",
alt: "First plaits!!",
description: "First plaits!!",
tags: ["garlic"]
},

// ============================= 2022 ===============================
// ============================= 2021 ===============================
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


/* BUILD PAGE (re-run whenever the filter changes) */

function entryTags(entry){
  return (entry.tags && entry.tags.length) ? entry.tags : ["garlic"];
}

function buildPage(){

  timeline.innerHTML = "";
  yearNav.innerHTML = "";

  const shown = diaryEntries.filter(e =>
    activeTag === "all" || entryTags(e).includes(activeTag));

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

  Object.keys(grouped).sort((a,b)=>b-a).forEach(year => {

    const yearHeader = document.createElement("div");
    yearHeader.className = "year-header";
    yearHeader.id = "year-"+year;
    yearHeader.innerText = year;
    timeline.appendChild(yearHeader);

    const link = document.createElement("a");
    link.href = "#year-"+year;
    link.innerText = year;
    yearNav.appendChild(link);

    /* newest first within the year */
    grouped[year].sort((a,b)=>b.month-a.month).forEach(entry => {

      const item = document.createElement("div");
      item.className = "timeline-item";

      const img = entry.image
        ? `<img src="${entry.image}" alt="${entry.alt}" class="timeline-image" loading="lazy">`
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



/* IMAGE MODAL */

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");


document.addEventListener("click", e => {

if(e.target.classList.contains("timeline-image")){

modal.style.display="flex";
modalImg.src = e.target.src;

}

});


closeModal.onclick = ()=> modal.style.display="none";
modal.onclick = ()=> modal.style.display="none";



