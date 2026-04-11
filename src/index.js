function updateTime() {
    
//Los angeles 
let losAngelesElement= document.querySelector("#losAngeles");

let losAngelesDateElement= losAngelesElement.querySelector(".dates");
let losAngelesTimeElement= losAngelesElement.querySelector(".times");
let losAngelesTime= moment().tz("America/Los_Angeles");


losAngelesDateElement.innerHTML=moment(). format("MMMM Do YYYY");
losAngelesTimeElement.innerHTML=losAngelesTime.format("h:mm:ss [<small>]A[</small>]");




//Paris
let ParisElement= document.querySelector("#Paris");

let ParisDateElement= ParisElement.querySelector(".dates");
let ParisTimeElement= ParisElement.querySelector(".times");
let ParisTime= moment().tz("Europe/Paris");


ParisDateElement.innerHTML=moment(). format("MMMM Do YYYY");
ParisTimeElement.innerHTML=ParisTime.format("h:mm:ss [<small>]A[</small>]");

}

function updateCity(event){
    let cityTimeZone= event.target.value;
    if(cityTimeZone ==="current"){
        cityTimeZone=moment.tz.guess();
    }
    
    let cityTime= moment().tz(cityTimeZone);
    let cityName= cityTimeZone.replace("_", " ").split("/")[1];
    let citiesElement= document.querySelector("#cities");
    
    citiesElement.innerHTML=`
        
    <div class="cities" id="Paris">
    <div>
        <h2>${cityTimeZone}</h2>
        <div class="dates">${cityTime.format("MMMM Do YYYY")} </div>
        </div>
        <div class="times">${cityTime.format("h:mm:ss")} <small>${cityTime.format("A")}</small></div>
    </div>
    <a href="/"> All cities </a>
    `;

}


updateTime();
setInterval(updateTime,1000);


let citiesSelectElement= document.querySelector("#city");

citiesSelectElement.addEventListener("change", updateCity);


