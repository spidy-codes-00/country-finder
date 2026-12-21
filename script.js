
// Select HTML elements
const searchForm = document.getElementById("searchForm");
const countryCodeInput = document.getElementById("countryCode");
const result = document.getElementById("result");
const statusMessage = document.getElementById("status");
const themeToggle = document.getElementById("themeToggle");

// Search for a country
searchForm.addEventListener("submit", async function(event) {

    // Stop the page from refreshing
    event.preventDefault();

    const code = countryCodeInput.value.trim().toUpperCase();

    // Clear previous result
    result.innerHTML = "";
    statusMessage.textContent = "Loading country information...";

    try {
        // Fetch country information from API
        const response = await fetch(
            `https://countries.dev/alpha/${encodeURIComponent(code)}`
        );

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Country not found. Please enter a valid code.");
        }

        // Convert response into JSON
        const country = await response.json();

        // Display country information
        displayCountry(country);

        statusMessage.textContent = "Country information found!";

    } catch (error) {
        statusMessage.textContent = error.message;
    }
});


// Function to display country information
function displayCountry(country) {

    result.innerHTML = "";

    const card = document.createElement("div");
    card.className = "country-card";

    const flag = document.createElement("div");
    flag.className = "country-flag";
    flag.textContent = country.flag || "🌍";

    const name = document.createElement("h2");
    name.textContent = country.name || "Unknown country";

    const code = document.createElement("p");
    code.className = "country-code";
    code.textContent =
        `ISO Code: ${country.alpha2Code || "-"} / ${country.alpha3Code || "-"}`;

    const info = document.createElement("div");
    info.className = "country-info";

    // Helper to create information items safely
    function addInfo(label, value) {
        const item = document.createElement("div");
        item.className = "info-item";

        const heading = document.createElement("h3");
        heading.textContent = label;

        const paragraph = document.createElement("p");
        paragraph.textContent = value || "Not available";

        item.appendChild(heading);
        item.appendChild(paragraph);
        info.appendChild(item);
    }

    addInfo("Capital", country.capital);
    addInfo("Region", country.region);
    addInfo("Subregion", country.subregion);
    addInfo(
        "Population",
        country.population?.toLocaleString()
    );
    addInfo(
        "Area",
        country.area ? `${country.area.toLocaleString()} km²` : ""
    );
    addInfo(
        "Currency",
        country.currencies?.map(currency =>
            `${currency.name} (${currency.code})`
        ).join(", ")
    );
    addInfo(
        "Languages",
        country.languages?.map(language => language.name).join(", ")
    );
    addInfo(
        "Calling Code",
        country.callingCodes?.map(number => `+${number}`).join(", ")
    );

    card.appendChild(flag);
    card.appendChild(name);
    card.appendChild(code);
    card.appendChild(info);

    result.appendChild(card);
}


// Dark and light mode
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "Dark Mode";
    } else {
        themeToggle.textContent = "Light Mode";
    }

});
