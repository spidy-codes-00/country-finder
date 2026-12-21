const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca2";

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const regionFilter = document.querySelector("#regionFilter");
const countryGrid = document.querySelector("#countryGrid");
const statusMessage = document.querySelector("#status");
const resultCount = document.querySelector("#resultCount");
const themeToggle = document.querySelector("#themeToggle");

let allCountries = [];

async function loadCountries() {
  statusMessage.textContent = "Loading countries...";
  try {
    const response = await fetch(API_URL);

    // fetch does not automatically treat HTTP errors (such as 404) as exceptions.
    if (!response.ok) {
      throw new Error("The country service returned an error.");
    }

    allCountries = await response.json();
    allCountries.sort((a, b) => a.name.common.localeCompare(b.name.common));
    showCountries(allCountries);
    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent = "Could not load countries. Please check your internet connection and try again.";
    resultCount.textContent = "0 countries";
    console.error(error);
  }
}

function showCountries(countries) {
  countryGrid.replaceChildren();

  if (countries.length === 0) {
    statusMessage.textContent = "No countries found. Try another search.";
    resultCount.textContent = "0 countries";
    return;
  }

  statusMessage.textContent = "";
  resultCount.textContent = `${countries.length} ${countries.length === 1 ? "country" : "countries"} found`;

  countries.forEach((country) => {
    const card = document.createElement("article");
    card.className = "country-card";

    const flagWrap = document.createElement("div");
    flagWrap.className = "flag-wrap";

    const flag = document.createElement("img");
    flag.src = country.flags?.svg || country.flags?.png || "";
    flag.alt = country.flags?.alt || `Flag of ${country.name.common}`;
    flag.loading = "lazy";
    flagWrap.appendChild(flag);

    const info = document.createElement("div");
    info.className = "country-info";

    const name = document.createElement("h3");
    name.textContent = country.name.common;

    const capital = document.createElement("p");
    capital.innerHTML = `<strong>Capital:</strong> ${country.capital?.[0] || "N/A"}`;

    const region = document.createElement("p");
    region.innerHTML = `<strong>Region:</strong> ${country.region || "N/A"}`;

    const population = document.createElement("p");
    population.innerHTML = `<strong>Population:</strong> ${Number(country.population || 0).toLocaleString()}`;

    info.append(name, capital, region, population);
    card.append(flagWrap, info);
    countryGrid.appendChild(card);
  });
}

function filterCountries() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  const filtered = allCountries.filter((country) => {
    const matchesName = country.name.common.toLowerCase().includes(searchTerm);
    const matchesRegion = !selectedRegion || country.region === selectedRegion;
    return matchesName && matchesRegion;
  });

  showCountries(filtered);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  filterCountries();
});

searchInput.addEventListener("input", filterCountries);
regionFilter.addEventListener("change", filterCountries);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "🌙 Dark mode" : "☀ Light mode";
});

loadCountries();
