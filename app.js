

const dropdowns = document.querySelectorAll(".dropdown select");
const button = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/";
window.addEventListener("load", () => {
updateExchangeRate();
})
for (let select of dropdowns) {
    for(currcode in countryList) {
        let newoption = document.createElement("option");
        newoption.innerText = currcode;
        newoption.value = currcode;
        if(select.name === "from" && currcode === "USD") {
            newoption.selected = "selected";
        } else if(select.name === "to" && currcode === "INR") {
            newoption.selected = "selected";
        }
        select.append(newoption); 
    }
    select.addEventListener("change", (eve) => {
        updateFlag(eve.target);
    });
}
const updateFlag = (element) => {
    let currcode = element.value;
    console.log(currcode);
    let countrycode = countryList[currcode];//IN
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newsrc;
}
button.addEventListener("click", (eve) => {
    eve.preventDefault();
    updateExchangeRate();
});

const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 0) {
        amtval = 1;
        amount.value = "1";
    } 
const url = `${BASE_URL}${fromcurr.value.toLowerCase()}.json`;
let response =  await fetch(url);
let data = await response.json();
let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];
finalAmount = amtval * rate;
msg.innerText = `${amtval} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;

};

