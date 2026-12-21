// Select the HTML elements we need
const searchForm = document.getElementById("searchForm");
const countryCodeInput = document.getElementById("countryCode");
const result = document.getElementById("result");
const statusMessage = document.getElementById("status");
const themeToggle = document.getElementById("themeToggle");

// Search for a country when the form is submitted
searchForm.addEventListener("submit", async function (event) {
  // Prevent the browser from refreshing the page
  event.preventDefault();

  const code = countryCodeInput.value.trim().toUpperCase();

  // Accept only 2-letter or 3-letter country codes
  if (!/^[A-Z]{2,3}$/.test(code)) {
    result.replaceChildren();
    statusMessage.textContent =
      "Please enter a valid 2-letter or 3-letter country code.";
    countryCodeInput.focus();
    return;
  }

  // Clear the previous result and show a loading message
  result.replaceChildren();
  statusMessage.textContent = "Loading country information...";

  try {
    // Ask the Countries.dev API for the country
    const response = await fetch(
      `https://countries.dev/alpha/${encodeURIComponent(code)}`
    );

    // The API returns 404 when the country code is not found
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Country not found. Check the code and try again.");
      }
      throw new Error("Something went wrong. Please try again.");
    }

    // Convert the response into a JavaScript object
    const country = await response.json();

    // Show the country information on the page
    displayCountry(country);
    statusMessage.textContent = "Country information found!";
  } catch (error) {
    statusMessage.textContent =
      error instanceof TypeError
        ? "Could not connect to the API. Check your internet connection and try again."
        : error.message;
  }
});

// Create and display the country information card
function displayCountry(country) {
  const card = document.createElement("section");
  card.className = "country-card";

  const flag = document.createElement("div");
  flag.className = "country-flag";
  flag.textContent = country.flag || "🌍";
  flag.setAttribute("aria-label", `${country.name || "Country"} flag`);

  const name = document.createElement("h2");
  name.textContent = country.name || "Unknown country";

  const code = document.createElement("p");
  code.className = "country-code";
  code.textContent =
    `ISO Code: ${country.alpha2Code || "-"} / ${country.alpha3Code || "-"}`;

  const info = document.createElement("div");
  info.className = "country-info";

  // This helper creates one information box
  function addInfo(label, value) {
    const item = document.createElement("div");
    item.className = "info-item";

    const heading = document.createElement("h3");
    heading.textContent = label;

    const paragraph = document.createElement("p");
    paragraph.textContent =
      value !== undefined && value !== null && value !== ""
        ? String(value)
        : "Not available";

    item.append(heading, paragraph);
    info.appendChild(item);
  }

  addInfo("Capital", country.capital);
  addInfo("Region", country.region);
  addInfo("Subregion", country.subregion);

  addInfo(
    "Population",
    typeof country.population === "number"
      ? country.population.toLocaleString()
      : country.population
  );

  addInfo(
    "Area",
    typeof country.area === "number"
      ? `${country.area.toLocaleString()} km²`
      : country.area
  );

  addInfo(
    "Currency",
    country.currencies
      ?.map((currency) =>
        `${currency.name || "Unknown"} (${currency.code || "-"})`
      )
      .join(", ")
  );

  addInfo(
    "Languages",
    country.languages?.map((language) => language.name).join(", ")
  );

  addInfo(
    "Calling Code",
    country.callingCodes?.map((number) => `+${number}`).join(", ")
  );

  card.append(flag, name, code, info);
  result.replaceChildren(card);
}

// Switch between dark mode and light mode
themeToggle.addEventListener("click", function () {
  const isLight = document.body.classList.toggle("light-theme");

  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});
