console.log('----- Calendar page -----');

const month = document.querySelector('.month');
const weekday = document.querySelector('.weekday');
const dayNumber = document.querySelector('.dayNumber');
const year = document.querySelector('.year');


const monthArray = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const weekdayArray = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const d = new Date();

month.innerText = monthArray[d.getMonth()];
weekday.innerText = weekdayArray[d.getDay()];
dayNumber.innerText = d.getDate();
year.innerText = d.getFullYear();

