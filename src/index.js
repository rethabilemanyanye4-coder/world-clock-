function updateTime() {
    
//Los angeles 
let losAngelesElement= document.querySelector("#losAngeles");
let losAngelesDateElement= losAngelesElement.querySelector(".dates");
let losAngelesTimeElement= losAngelesElement.querySelector(".times");
let losAngelesTime= mpment().tz("America/Los_Angeles");


losAngelesDateElement.innerHTML=moment(). format("MMMM Do YYYY");
losAngelesTimeElement.innerHTML=losAngelesTime.format("h:mn:ss [<small>A</small>]");



//Paris
let ParisElement= document.querySelector("#Paris");
let ParisDateElement= ParisElement.querySelector(".dates");
let ParisTimeElement= ParisElement.querySelector(".times");
let ParisTime= mpment().tz("Europe/Paris");


ParisDateElement.innerHTML=moment(). format("MMMM Do YYYY");
ParisTimeElement.innerHTML=ParisTime.format("h:mn:ss [<small>A</small>]");
}
updateTime();
setInterval(updateTime,1000);

