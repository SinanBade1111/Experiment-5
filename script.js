function getCountryData() {

    let countryName = document.getElementById("country").value.trim();

    if (countryName === "") {
        alert("⚠ Please enter a country name");
        return;
    }

    let url = "https://restcountries.com/v3.1/name/" + countryName;


    let xhttp = new XMLHttpRequest();

 
    xhttp.open("GET", url, true);

 
    xhttp.onreadystatechange = function () {

        if (this.readyState === 4 && this.status === 200) {

            let data = JSON.parse(this.responseText);
            let country = data[0];

            let name = country.name.common;

            let capital = country.capital 
                ? country.capital[0] 
                : "Not Available";

            let population = country.population;

            let currencyName = "Not Available";
            let currencyCode = "N/A";

            if (country.currencies) {
                let currencyKey = Object.keys(country.currencies)[0];
                currencyName = country.currencies[currencyKey].name;
                currencyCode = currencyKey;
            }

            let conversionRate = 90;

            
            document.getElementById("name").innerText =
                "🌍 Country: " + name;

            document.getElementById("capital").innerText =
                "🏙 Capital: " + capital;

            document.getElementById("population").innerText =
                "👥 Population: " + population.toLocaleString();

            document.getElementById("currency").innerText =
                "💰 Currency: " + currencyName + " (" + currencyCode + ")";

            document.getElementById("conversion").innerText =
                "💱 1 " + currencyCode + " ≈ ₹" + conversionRate + " (approx)";
        }

        else if (this.readyState === 4 && this.status !== 200) {
            alert("❌ Country not found!");
        }
    };

    xhttp.send();
}