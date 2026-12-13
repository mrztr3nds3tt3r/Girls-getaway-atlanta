
/* =========================================
   THE GIRLS' GETAWAY — THE CITY TAKEOVER
   Portfolio Demo Interactions
   ========================================= */

const STORAGE = {
  packing: "girlsGetawayPacking",
  budget: "girlsGetawayBudget",
  expenses: "girlsGetawayExpenses",
  votes: "girlsGetawayVotes",
  myVote: "girlsGetawayMyVote",
  guests: "girlsGetawayGuests"
};

function loadData(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}


// =========================================
// 1. COUNTDOWN
// =========================================

// Add a real sample date when you want the countdown
// to become active. Format: 2027-06-18T15:00:00

const tripDate = "";

function updateCountdown() {
  const countdown = document.getElementById("countdown");
  if (!countdown) return;

  if (!tripDate) return;

  const target = new Date(tripDate).getTime();
  const difference = target - Date.now();

  if (Number.isNaN(target)) return;

  if (difference <= 0) {
    countdown.innerHTML = "<h3>THE GETAWAY IS HERE!</h3>";
    return;
  }

  const values = [
    Math.floor(difference / 86400000),
    Math.floor((difference / 3600000) % 24),
    Math.floor((difference / 60000) % 60),
    Math.floor((difference / 1000) % 60)
  ];

  countdown.querySelectorAll("strong").forEach((element, index) => {
    element.textContent = String(values[index]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =========================================
// 2. PACKING CHECKLIST
// =========================================

const packingList = document.getElementById("packing-list");
const packingProgress = document.getElementById("packing-progress");
const packingCount = document.getElementById("packing-count");

if (packingList) {
  const packingBoxes = [...packingList.querySelectorAll('input[type="checkbox"]')];
  const savedPacking = loadData(STORAGE.packing, []);

  packingBoxes.forEach((box, index) => {
    box.checked = savedPacking.includes(index);

    box.addEventListener("change", updatePacking);
  });

  function updatePacking() {
    const completed = [];

    packingBoxes.forEach((box, index) => {
      if (box.checked) completed.push(index);
    });

    saveData(STORAGE.packing, completed);

    const total = packingBoxes.length;
    const packed = completed.length;
    const percent = total ? (packed / total) * 100 : 0;

    if (packingProgress) {
      packingProgress.style.width = percent + "%";
    }

    if (packingCount) {
      packingCount.textContent =
        `${packed} of ${total} items packed`;
    }
  }

  updatePacking();
}


// =========================================
// 3. BUDGET TRACKER
// =========================================

const budgetInput = document.getElementById("budget-total");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const addExpenseButton = document.getElementById("add-expense");

const budgetDisplay = document.getElementById("budget-display");
const expenseDisplay = document.getElementById("expense-display");
const remainingDisplay = document.getElementById("remaining-display");
const expenseList = document.getElementById("expense-list");

let expenses = loadData(STORAGE.expenses, []);
let budget = loadData(STORAGE.budget, 0);

function money(value) {
  return Number(value).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
}

function updateBudget() {
  const totalExpenses = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const remaining = budget - totalExpenses;

  if (budgetDisplay) budgetDisplay.textContent = money(budget);
  if (expenseDisplay) expenseDisplay.textContent = money(totalExpenses);
  if (remainingDisplay) remainingDisplay.textContent = money(remaining);

  if (remainingDisplay) {
    remainingDisplay.style.color =
      remaining < 0 ? "#ff8b8b" : "#D8B68B";
  }

  if (expenseList) {
    expenseList.replaceChildren();

    expenses.forEach((item, index) => {
      const li = document.createElement("li");
      const description = document.createElement("span");
      const remove = document.createElement("button");

      description.textContent = `${item.name} — ${money(item.amount)}`;

      remove.type = "button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${item.name}`);

      remove.addEventListener("click", () => {
        expenses.splice(index, 1);
        saveData(STORAGE.expenses, expenses);
        updateBudget();
      });

      li.append(description, remove);
      expenseList.appendChild(li);
    });
  }
}

if (budgetInput) {
  budgetInput.value = budget || "";

  budgetInput.addEventListener("input", () => {
    budget = Math.max(0, Number(budgetInput.value) || 0);
    saveData(STORAGE.budget, budget);
    updateBudget();
  });
}

if (addExpenseButton) {
  addExpenseButton.addEventListener("click", () => {
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (!name || !Number.isFinite(amount) || amount <= 0) {
      alert("Please enter an expense description and a valid amount.");
      return;
    }

    expenses.push({ name, amount });

    saveData(STORAGE.expenses, expenses);

    expenseName.value = "";
    expenseAmount.value = "";

    updateBudget();
  });
}

updateBudget();


// =========================================
// 4. GROUP VOTING
// =========================================

const voteButton = document.getElementById("submit-vote");
const voteResult = document.getElementById("vote-result");

let votes = loadData(STORAGE.votes, {});
const previousVote = loadData(STORAGE.myVote, "");

function showVoteResults(message = "") {
  if (!voteResult) return;

  const choices = [
    "Brunch & shopping",
    "Spa day",
    "Poolside relaxation",
    "Nightlife adventure"
  ];

  const totalVotes = Object.values(votes).reduce(
    (sum, value) => sum + value,
    0
  );

  const results = choices.map(choice => {
    const count = votes[choice] || 0;
    return `${choice}: ${count}`;
  });

  voteResult.textContent =
    (message ? message + " " : "") +
    `Demo votes (${totalVotes} total): ` +
    results.join(" | ");
}

if (voteButton) {
  voteButton.addEventListener("click", () => {
    const selected = document.querySelector(
      'input[name="vote"]:checked'
    );

    if (!selected) {
      if (voteResult) {
        voteResult.textContent = "Choose an option before voting.";
      }
      return;
    }

    if (previousVote) {
      votes[previousVote] = Math.max(
        0,
        (votes[previousVote] || 0) - 1
      );
    }

    votes[selected.value] = (votes[selected.value] || 0) + 1;

    saveData(STORAGE.votes, votes);
    saveData(STORAGE.myVote, selected.value);

    showVoteResults("Your vote has been recorded!");
  });
}

showVoteResults();


// =========================================
// 5. RSVP / GUEST LIST
// =========================================

const rsvpForm = document.getElementById("rsvp-form");
const guestList = document.getElementById("guest-list");
const rsvpMessage = document.getElementById("rsvp-message");

let guests = loadData(STORAGE.guests, []);

function displayGuests() {
  if (!guestList) return;

  guestList.replaceChildren();

  if (guests.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "Your name could be the first on the list!";
    guestList.appendChild(empty);
    return;
  }

  guests.forEach(guest => {
    const item = document.createElement("li");
    item.textContent = `${guest.name} — ${guest.status}`;
    guestList.appendChild(item);
  });
}

if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("guest-name").value.trim();
    const status = document.getElementById("guest-status").value;

    if (!name || !status) return;

    const existingIndex = guests.findIndex(
      guest => guest.name.toLowerCase() === name.toLowerCase()
    );

    const newGuest = { name, status };

    if (existingIndex >= 0) {
      guests[existingIndex] = newGuest;
    } else {
      guests.push(newGuest);
    }

    saveData(STORAGE.guests, guests);

    if (rsvpMessage) {
      rsvpMessage.textContent =
        `Thank you, ${name}! Your response has been saved.`;
    }

    rsvpForm.reset();
    displayGuests();
  });
}

displayGuests();


// =========================================
// 6. NAVIGATION & PAGE ENHANCEMENTS
// =========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

document.querySelectorAll("details").forEach(day => {
  const summary = day.querySelector("summary");

  if (summary) {
    summary.setAttribute("aria-expanded", day.open);

    day.addEventListener("toggle", () => {
      summary.setAttribute("aria-expanded", day.open);
    });
  }
});

document.querySelectorAll("img").forEach(photo => {
  photo.loading = "lazy";
});

console.log("The Girls' Getaway demo is ready!");
