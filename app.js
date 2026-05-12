const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// Populate dropdowns from codes.js
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

const updateExchangeRate = async () => {
  try {
    const amountInput = document.querySelector(".amount input");
    let amount = amountInput.value || 1;

    const base = fromCurr.value.toLowerCase();
    const target = toCurr.value.toLowerCase();

    // fetch entire base data
    const URL = `${BASE_URL}/${base}.json`;
    console.log("Fetching:", URL);

    const response = await fetch(URL);
    if (!response.ok) throw new Error("API Error");
    const data = await response.json();

    // rate for target currency
    const rate = data[base][target];
    if (!rate) throw new Error("Rate not found");

    msg.innerText = `${amount} ${fromCurr.value} = ${(amount * rate).toFixed(2)} ${toCurr.value}`;
  } catch (error) {
    console.error(error);
    msg.innerText = "Error fetching exchange rate";
  }
};

const updateFlag = (element) => {
  const countryCode = countryList[element.value];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", updateExchangeRate);
