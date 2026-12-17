//your JS code here. If required.
let countr = document.getElementById("counter");
let incrementbutton = document.getElementById("incrementBtn");
let count = 0;
incrementbutton.addEventListener("click", ()=>{
	count++;
	countr.textContent = count;
	alert("Increment button is clicked")
});