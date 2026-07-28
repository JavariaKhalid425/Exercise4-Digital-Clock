//Creata a digital seconds clock using setInterval data object in Javascript .
//The Dataobject can be used to get the date,time,hours, and seconds which can be updated using setInterval.
//Try to keep the UI goodlooking 

function showTime(){
let d=new Date();
let hours=d.getHours()
let minutes=d.getMinutes()
let seconds=d.getSeconds()



let period;

 
    if (hours >= 12) {
        period = "PM";
    } else {
        period = "AM";
    }

    
   hours = hours % 12;

if (hours == 0) {
    hours = 12;
}

    
    

let time=hours+":"+minutes+":"+seconds + ":"+period;
document.getElementById("clock").innerHTML=time;
}

showTime();

setInterval(() => {
    showTime()
}, 1000);