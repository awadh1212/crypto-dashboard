// 1. Fetch live prices from the CryptoCompare API (No rate limits for basic use)
async function getCryptoPrices() {
  try {
    const response = await fetch("https://cryptocompare.com");
    const data = await response.json();

    // Extract the numbers from the new API structure
    const btcPrice = data.BTC.USD;
    const ethPrice = data.ETH.USD;

    // 2. Update the HTML text with real prices
    const container = document.getElementById("price-container");
    container.innerHTML = `
            <p><strong>Bitcoin (BTC):</strong> $${btcPrice.toLocaleString()}</p>
            <p><strong>Ethereum (ETH):</strong> $${ethPrice.toLocaleString()}</p>
        `;

    // 3. Draw the visual chart
    drawChart(btcPrice, ethPrice);
  } catch (error) {
    console.error("Error fetching data:", error);
    document.getElementById("price-container").innerHTML =
      "<p>Error loading prices. Try refreshing!</p>";
  }
}

// 4. Function to generate the visual graph using Chart.js
function drawChart(btcPrice, ethPrice) {
  const ctx = document.getElementById("cryptoChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Bitcoin (USD)", "Ethereum (USD)"],
      datasets: [
        {
          label: "Current Price",
          data: [btcPrice, ethPrice],
          backgroundColor: ["#f2a900", "#3c3c3d"],
        },
      ],
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } },
    },
  });
}

// 5. Run the function automatically when the page opens
getCryptoPrices();
