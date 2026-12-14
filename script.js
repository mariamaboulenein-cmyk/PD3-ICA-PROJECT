/* =========================================================
   StudyBuddy – shared JavaScript for every page
   Each section only runs if its elements exist on the page.
   ========================================================= */

/* ---------- Small helpers ---------- */
function $(selector) { return document.querySelector(selector); }
function $all(selector) { return document.querySelectorAll(selector); }

// Saves data in the browser so it survives moving between pages
function save(key, value) {
  try { localStorage.setItem("studybuddy-" + key, JSON.stringify(value)); } catch (e) { /* storage not available */ }
}
function load(key, fallback) {
  try {
    var value = localStorage.getItem("studybuddy-" + key);
    return value === null ? fallback : JSON.parse(value);
  } catch (e) { return fallback; }
}

// Shows a short message at the bottom of the phone
function showToast(message) {
  var toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(function () { toast.classList.remove("show"); }, 1800);
}

// Shows a message, then opens another page
function goTo(page, message) {
  if (message) {
    showToast(message);
    setTimeout(function () { window.location.href = page; }, 900);
  } else {
    window.location.href = page;
  }
}

// Shows or hides cards that match a search box
function filterCards(input, cards, emptyMessage, getText) {
  var term = input.value.trim().toLowerCase();
  var visible = 0;
  cards.forEach(function (card) {
    var match = getText(card).toLowerCase().indexOf(term) !== -1;
    card.classList.toggle("hidden", !match);
    if (match) visible++;
  });
  if (emptyMessage) emptyMessage.classList.toggle("show", visible === 0);
}

/* ---------- Chips: tap to select ---------- */
$all(".chips[data-multi] .chip").forEach(function (chip) {
  chip.addEventListener("click", function () { chip.classList.toggle("selected"); });
});
$all(".chips[data-single]").forEach(function (group) {
  group.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      group.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("selected"); });
      chip.classList.add("selected");
    });
  });
});

/* ---------- Log in page ---------- */
var loginForm = $("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var email = $("#email");
    var password = $("#password");
    email.classList.toggle("error", email.value.trim() === "");
    password.classList.toggle("error", password.value.trim() === "");
    if (email.value.trim() === "" || password.value.trim() === "") {
      showToast("Please enter your email and password");
      return;
    }
    goTo("home.html", "Welcome back!");
  });
}

/* ---------- Create account page ---------- */
var signupForm = $("#signup-form");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = $("#name");
    if (name.value.trim() === "") {
      name.classList.add("error");
      showToast("Please enter your name");
      return;
    }
    goTo("home.html", "Account created – welcome, " + name.value.trim().split(" ")[0] + "!");
  });
}

/* ---------- Home page: search box opens the groups page ---------- */
var homeSearch = $("#home-search");
if (homeSearch) {
  homeSearch.addEventListener("keydown", function (event) {
    if (event.key === "Enter") goTo("groups.html");
  });
}

/* ---------- Search partners page ---------- */
var partnerSearch = $("#partner-search");
if (partnerSearch) {
  var studentCards = $all(".student-card");
  var runPartnerFilter = function () {
    filterCards(partnerSearch, studentCards, $("#no-partners"), function (card) { return card.dataset.subjects; });
  };
  partnerSearch.addEventListener("input", runPartnerFilter);
  $("#apply-filters").addEventListener("click", function () {
    runPartnerFilter();
    showToast("Filters applied");
  });

  $all(".connect-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      var sent = button.classList.toggle("sent");
      button.textContent = sent ? "Requested" : "Connect";
      if (sent) showToast("Connection request sent");
    });
  });
}

/* ---------- Study groups page ---------- */
var groupList = $("#group-list");
if (groupList) {
  // Add any groups the user created on the "Create group" page
  load("groups", []).forEach(function (group) {
    var card = document.createElement("div");
    card.className = "card group-card";
    card.innerHTML =
      '<div><h3></h3><p class="muted"><span class="subject"></span> · <span class="count">1</span>/10 members</p></div>' +
      '<button class="btn-small btn-joined" data-join>Joined</button>';
    card.querySelector("h3").textContent = group.name;
    card.querySelector(".subject").textContent = group.course;
    groupList.prepend(card);
  });

  // Join / leave a group
  groupList.addEventListener("click", function (event) {
    var button = event.target.closest("[data-join]");
    if (!button) return;
    var count = button.closest(".group-card").querySelector(".count");
    if (button.classList.contains("btn-join")) {
      button.className = "btn-small btn-joined";
      button.textContent = "Joined";
      count.textContent = Number(count.textContent) + 1;
      showToast("You joined the group");
    } else {
      button.className = "btn-small btn-join";
      button.textContent = "Join";
      count.textContent = Number(count.textContent) - 1;
    }
  });

  // Search groups by name or subject
  var groupSearch = $("#group-search");
  groupSearch.addEventListener("input", function () {
    filterCards(groupSearch, groupList.querySelectorAll(".group-card"), $("#no-groups"), function (card) {
      return card.textContent;
    });
  });
}

/* ---------- Create group page ---------- */
var groupForm = $("#group-form");
if (groupForm) {
  groupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = $("#group-name");
    var course = $("#course-name");
    name.classList.toggle("error", name.value.trim() === "");
    course.classList.toggle("error", course.value.trim() === "");
    if (name.value.trim() === "" || course.value.trim() === "") {
      showToast("Please add a group name and course");
      return;
    }
    var groups = load("groups", []);
    groups.push({ name: name.value.trim(), course: course.value.trim() });
    save("groups", groups);
    goTo("groups.html", "Group created!");
  });
}

/* ---------- Schedule page ---------- */
var switcher = $("#view-switcher");
if (switcher) {
  var setView = function (view) {
    switcher.querySelectorAll("button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.view === view);
    });
    $("#week-view").classList.toggle("hidden", view === "month");
    $("#month-view").classList.toggle("hidden", view !== "month");
    $("#today-section").classList.toggle("hidden", view === "month");
    $("#tomorrow-section").classList.toggle("hidden", view !== "week");
  };

  switcher.querySelectorAll("button").forEach(function (button) {
    button.addEventListener("click", function () { setView(button.dataset.view); });
  });

  // Picking a day in the week strip
  $all(".day").forEach(function (day) {
    day.addEventListener("click", function () {
      $all(".day").forEach(function (d) { d.classList.remove("active"); });
      day.classList.add("active");
    });
  });

  // In month view, Nov 21 and 22 jump back to the week view
  $all("[data-month-day]").forEach(function (cell) {
    cell.addEventListener("click", function () {
      var d = cell.dataset.monthDay;
      if (d === "21" || d === "22") setView("week");
      else showToast("No sessions on Nov " + d);
    });
  });

  // Show the session confirmed on the "Schedule session" page
  if (load("sessionScheduled", false)) {
    $("#new-session").classList.remove("hidden");
    $("#new-session").classList.add("new");
  }
}

/* ---------- Schedule session page ---------- */
var confirmButton = $("#confirm-session");
if (confirmButton) {
  confirmButton.addEventListener("click", function () {
    save("sessionScheduled", true);
    goTo("schedule.html", "Session confirmed!");
  });
}

/* ---------- Reminder settings page ---------- */
$all(".toggle").forEach(function (toggle) {
  toggle.addEventListener("click", function () { toggle.classList.toggle("on"); });
});
$all(".time-chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    $all(".time-chip").forEach(function (c) { c.classList.remove("selected"); });
    chip.classList.add("selected");
  });
});
var saveSettings = $("#save-settings");
if (saveSettings) {
  saveSettings.addEventListener("click", function () { goTo("schedule.html", "Reminder settings saved"); });
}

/* ---------- Profile data (shared by Profile and Edit Profile) ---------- */
var defaultProfile = {
  bio: "Looking for classmates to revise with.",
  courses: ["ICA", "Managerial Accounting"],
  mode: "Online"
};
var profile = load("profile", defaultProfile);

/* ---------- My Study Profile page ---------- */
var profileBio = $("#profile-bio");
if (profileBio) {
  profileBio.textContent = profile.bio;
  $("#profile-mode").textContent = profile.mode;
  var courseBox = $("#profile-courses");
  courseBox.innerHTML = "";
  profile.courses.forEach(function (course) {
    var chip = document.createElement("span");
    chip.className = "chip small selected";
    chip.textContent = course;
    courseBox.appendChild(chip);
  });

  // Weekly availability slots
  var slots = load("slots", [{ day: "Tuesday", start: "4:00 PM", end: "5:00 PM" }]);
  var slotList = $("#slot-list");

  var renderSlots = function () {
    slotList.innerHTML = "";
    slots.forEach(function (slot, index) {
      var row = document.createElement("div");
      row.className = "card slot";
      row.innerHTML = '<span></span><button class="btn-secondary">Remove</button>';
      row.querySelector("span").textContent = slot.day + " · " + slot.start + "–" + slot.end;
      row.querySelector("button").addEventListener("click", function () {
        slots.splice(index, 1);
        save("slots", slots);
        renderSlots();
        showToast("Slot removed");
      });
      slotList.appendChild(row);
    });
    $("#no-slots").classList.toggle("show", slots.length === 0);
  };
  renderSlots();

  $("#add-slot").addEventListener("click", function () {
    var start = $("#slot-start");
    var end = $("#slot-end");
    if (end.selectedIndex <= start.selectedIndex) {
      showToast("End time must be after start time");
      return;
    }
    slots.push({ day: $("#slot-day").value, start: start.value, end: end.value });
    save("slots", slots);
    renderSlots();
    showToast("Slot added");
  });
}

/* ---------- Edit Profile page ---------- */
var saveProfile = $("#save-profile");
if (saveProfile) {
  $("#edit-bio").value = profile.bio;
  $all("#edit-courses .chip").forEach(function (chip) {
    chip.classList.toggle("selected", profile.courses.indexOf(chip.textContent) !== -1);
  });
  $all("#edit-mode .chip").forEach(function (chip) {
    chip.classList.toggle("selected", chip.textContent === profile.mode);
  });

  saveProfile.addEventListener("click", function () {
    var courses = [];
    $all("#edit-courses .chip.selected").forEach(function (chip) { courses.push(chip.textContent); });
    var mode = $("#edit-mode .chip.selected");
    save("profile", {
      bio: $("#edit-bio").value.trim() || defaultProfile.bio,
      courses: courses,
      mode: mode ? mode.textContent : "Online"
    });
    goTo("profile.html", "Profile saved");
  });
}

async function loadWeather() {
  const weatherElement = document.getElementById("weather-text");
  const citySelect = document.getElementById("city-select");
  if (!weatherElement || !citySelect) return;

  const [lat, lon] = citySelect.value.split(",");
  const cityName = citySelect.options[citySelect.selectedIndex].text;
  weatherElement.textContent = "Loading weather for " + cityName + "...";

  try {
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const data = await response.json();

    const temp = data.current_weather.temperature;
    const windspeed = data.current_weather.windspeed;
    const time = new Date().toLocaleTimeString();

    weatherElement.textContent = `${cityName}: ${temp}°C | Wind: ${windspeed} km/h (updated ${time})`;
  } catch (error) {
    weatherElement.textContent = "Unable to load live weather.";
    console.error("Weather API Error:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadWeather();
  const weatherButton = document.getElementById("weather-btn");
  if (weatherButton) weatherButton.addEventListener("click", loadWeather);
});
