const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let input_field = document.querySelector(".from input")
let result_field = document.querySelector(".to input")
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");

document.querySelectorAll(".currencyDropdown").forEach(dropdown => {
    for (const currency in countryList) {
        const option = document.createElement("option");
        option.value = currency;
        option.textContent = `${currency} (${countryList[currency]})`;
        dropdown.appendChild(option);
    } 
    dropdown.addEventListener("change", (evt)=> changeFlag(evt.target))
});

function changeFlag(evt)
{
    let newSrc = `https://flagsapi.com/${countryList[evt.value]}/flat/64.png`;
    console.log(countryList[evt.value]);
    let img = evt.parentElement.querySelector("img");
    img.src = newSrc;
}

input_field.addEventListener("input", async ()=>{
    console.log(fromCurr.value, toCurr.value)
    const url = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`
    let amount = 0;
    amount = input_field.value
    try{
        let data = await fetch(url)
        data = await data.json()
        let total = amount*(data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()])
        if(isNaN(total)){
            total=Number(total)
            throw new Error("invalid");
        }
        result_field.value = total
    }catch{
        alert("Please enter a valid country")
    }
})

