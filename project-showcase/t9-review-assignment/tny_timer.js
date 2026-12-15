"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Review Assignment

   Event Timer
   Author: Gabriel Garcia
   Date:   12/13/2026

   This script displays the current date and time and counts down
   to 9:00 p.m. on the next July 4th.
*/

// Run the clock immediately, then update it once every second.
showClock();
setInterval(showClock, 1000);

/*
   showClock() displays the current date and time and calculates
   the remaining time until the July 4th fireworks.
*/
function showClock() {
   // Use the current date and time for the live countdown.
   var thisDay = new Date();

   // Format the date and time using the browser's local conventions.
   var localDate = thisDay.toLocaleDateString();
   var localTime = thisDay.toLocaleTimeString();

   // Write the date and time into the currentTime element.
   document.getElementById("currentTime").innerHTML =
      "<span>" + localDate + "</span><span>" + localTime + "</span>";

   // Determine the next July 4th and set the fireworks time to 9 p.m.
   var j4Date = nextJuly4(thisDay);
   j4Date.setHours(21);

   // Calculate the time remaining in milliseconds.
   var timeDiff = j4Date - thisDay;

   // Convert the remaining time into days, hours, minutes, and seconds.
   var days = timeDiff / (1000 * 60 * 60 * 24);
   var hrs = (timeDiff / (1000 * 60 * 60)) % 24;
   var mins = (timeDiff / (1000 * 60)) % 60;
   var secs = (timeDiff / 1000) % 60;

   // Display each value rounded down to the next lowest integer.
   document.getElementById("dLeft").textContent = Math.floor(days);
   document.getElementById("hLeft").textContent = Math.floor(hrs);
   document.getElementById("mLeft").textContent = Math.floor(mins);
   document.getElementById("sLeft").textContent = Math.floor(secs);
}

/*
   nextJuly4(currentDate) returns the next July 4th after currentDate.
*/
function nextJuly4(currentDate) {
   var cYear = currentDate.getFullYear();
   var jDate = new Date("July 4, 2021");
   jDate.setFullYear(cYear);
   if ((jDate - currentDate) < 0) jDate.setFullYear(cYear + 1);
   return jDate;
}
