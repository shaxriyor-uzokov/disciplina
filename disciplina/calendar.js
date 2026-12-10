let date = new Date();

let kun = date.getDate();
let oy = date.getMonth() + 1;
let yil = date.getFullYear();

let dateDay = document.querySelector("#current-date");
dateDay.textContent = `${oy} / ${kun} / ${yil}`;

dateDay.classList.add("date-style");

// One week
window.tanlanganSana = "";

let week = document.querySelector("#week-days");

let days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

let today = new Date();
let weekDay = today.getDay();

let monday = new Date(today);
monday.setDate(today.getDate() - (weekDay - 1));

for (let i = 0; i < 7; i++) {
  let daybox = document.createElement("div");
  daybox.textContent = `${days[i]} ${monday.getDate()}`;
  let sana = new Date(monday);
  week.append(daybox);

  if (monday.getDate() === today.getDate()) {
    daybox.classList.add("active");
  } else {
    daybox.classList.add("noactive");
  }

  daybox.addEventListener("click", function () {
    let yil = sana.getFullYear();
    let oy = sana.getMonth() + 1;
    let kun = sana.getDate();
    window.tanlanganSana = `${yil}-${oy}-${kun}`;
    render();
  });

  monday.setDate(monday.getDate() + 1);
}
render();
