// Home page: reads the market dates already on the page, hides any that have
// passed, and writes a "Next markets" line under the title. Keep the date lists
// in index.html up to date and this does the rest.
(function(){
  const months = ["january","february","march","april","may","june","july",
                  "august","september","october","november","december"];
  const today = new Date(); today.setHours(0,0,0,0);

  function parseDate(text){
    const m = text.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
    if(!m) return null;
    const mi = months.indexOf(m[2].toLowerCase());
    if(mi < 0) return null;
    return new Date(Number(m[3]), mi, Number(m[1]));
  }

  const upcoming = [];
  document.querySelectorAll(".datesUpcominmg > div").forEach(box => {
    const h = box.querySelector("h3, h2");
    const short = h ? h.innerText.replace(/ (&|and) District/i, "").replace(/ Farmers Market:?/i, "").replace(":", "").trim() : "";
    const items = box.querySelectorAll(".marketDates li");
    let left = 0;
    items.forEach(li => {
      const d = parseDate(li.innerText);
      if(d && d < today){ li.classList.add("pastDate"); }
      else { left++; if(d) upcoming.push({ date: d, market: short }); }
    });
    if(items.length && !left){
      const note = document.createElement("p");
      note.className = "marketWhen";
      note.innerText = "Dates for the coming months to be confirmed.";
      box.appendChild(note);
    }
  });

  // show the Once Off Appearances box only when it has dates
  const oneOff = document.getElementById("OneOffMarket");
  if(oneOff && oneOff.querySelector("li")) oneOff.classList.add("hasDates");

  const line = document.getElementById("nextMarket");
  if(!line || !upcoming.length) return;
  upcoming.sort((a,b) => a.date - b.date);
  const soon = upcoming.slice(0, 2).map(u => {
    const dayName = u.date.toLocaleDateString("en-AU", { weekday: "long" });
    const dm = u.date.toLocaleDateString("en-AU", { day: "numeric", month: "long" });
    return "<strong>" + u.market + "</strong> " + dayName + " " + dm;
  });
  line.innerHTML = "Next markets: " + soon.join(" &nbsp;&middot;&nbsp; ") +
    ' &nbsp;&middot;&nbsp; <a href="#findUs">all dates</a>';
})();
