function generateStory(){

let name = document.getElementById("name").value;
let pet = document.getElementById("pet").value;
let place = document.getElementById("place").value;
let treasure = document.getElementById("treasure").value;
let enemy = document.getElementById("enemy").value;
let vehicle = document.getElementById("vehicle").value;
let magic = document.getElementById("magic").value;

let story = `${name} and the loyal ${pet} traveled to the ${place} using a ${vehicle}. 
There they discovered the hidden ${treasure}. 
Suddenly, the evil ${enemy} appeared! 
But ${name} used the powerful ${magic} and defeated ${enemy}. 
Everyone celebrated as ${name} became the hero of ${place}!`;

document.getElementById("story").innerText = story;

}