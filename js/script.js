// 1. BUDGET CALCULATOR
function computeBudget() {
  const allowance = Number(document.getElementById("allowance").value);
  const food = Number(document.getElementById("food").value);
  const fare = Number(document.getElementById("fare").value);
  const school = Number(document.getElementById("school").value);
  const wants = Number(document.getElementById("wants").value);
  const left = allowance - food - fare - school - wants;

  if (left >= 0) {
    document.getElementById("result").textContent = "Money left: ₱" + left;
  } else {
    document.getElementById("result").textContent = "Over budget by ₱" + (-left);
  }
}

// 2. POLL: add 1 vote
function vote(id) {
  const count = document.getElementById(id);
  count.textContent = Number(count.textContent) + 1;
}

// 3. WELLNESS TRACKER
function checkWellness() {
  const sleep = Number(document.getElementById("sleep").value);
  const water = Number(document.getElementById("water").value);
  let message = "You slept " + sleep + " hours and drank " + water + " glasses of water.";

  if (sleep < 7) {
    message = message + " Try to get more rest.";
  }
  document.getElementById("wellness").textContent = message;
}

// 4. SELF-CARE CHECKLIST: count the ticked boxes
function countHabits() {
  const ticked = document.querySelectorAll(".check input:checked").length;
  document.getElementById("habits").textContent = ticked + "/6 healthy habits selected. This is a reflection activity, not a medical assessment.";
}
