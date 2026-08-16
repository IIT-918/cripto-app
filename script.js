async function getCryptoPrices() {
    try {
        const url =
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd";

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("bitcoin-price").innerHTML =
            "$" + data.bitcoin.usd;

        document.getElementById("ethereum-price").innerHTML =
            "$" + data.ethereum.usd;

        document.getElementById("dogecoin-price").innerHTML =
            "$" + data.dogecoin.usd;
    } catch (error) {
        console.log("Error fetching crypto prices:", error);
    }
}

// Page load hote hi prices fetch karo
getCryptoPrices();

// Har 30 second me update karo
setInterval(getCryptoPrices, 30000);