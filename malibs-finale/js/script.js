TaskController.log("come dance!")
//Define a function called 'write'
//A function is a GROUP of statements (instructions) that we always want to run all at once
//Always just descriptive names to functions
//This is called a 'Function Definition'.
//Functions DO NOT run automatically. We need to 'call' them to tell the computer to run them
//The 'function call' here happens from our form  'action' when the button is called by saying 'write()'
function write(){
    console.log("inside the write function");

    //variable declaration--block
    let favfood = (document.getElementById("food").value);
    console.log(favfood);

 let ani = (document.getElementById("animal").value);
    console.log(ani);

    let cosplay = (document.getElementById("cos").value);
    console.log(cosplay);

 let game = (document.getElementById("gam").value);
    console.log(game);

 let place = (document.getElementById("pla").value);
    console.log(place);

 let color = (document.getElementById("color").value);
    console.log(color);

 let emotion = (document.getElementById("emo").value);
    console.log(emotion);

 let drawing = (document.getElementById("dra").value);
    console.log(drawing);
//create an emty var that will hold the number
//when your var is going to hold text then set a defult to be an emty string
let cosplayMessage = "";

let favani = (document.querySelector('input[name="animal"]:checked').value);
console.log(favani);

let aniMessage;

//logic for the number message

if(favani=="food"){
    aniMessage= "yummmmm!";
}else if(favani=="ani"){
    aniMessage= "fur scales and more!";
}else if(favani=="gam"){
    aniMessage = "video game!";
}else if(favani=="cos"){
    aniMessage = "cosplay awsome!";
}else if(favani=="pla"){
    aniMessage = "places to be!";
}else if(favani=="color"){
    aniMessage = "colors!";
}else if(favani=="emo"){
    aniMessage = "emotional damage!";
}else if(favani=="dra"){
    aniMessage = "this arts amazing!";
}

//send new text to output div
document.getElementById("output").innerHTML = `<p>This is my story about ${aniMessage}. My resturant only serves ${favfood}. loves to cosplay ${cosplay}. and playing ${game}. but loves going to ${place}. loving all the ${color}. feeling ${emotion}. while ${drawing}</p>`;



//extra things placeholder spot?




}