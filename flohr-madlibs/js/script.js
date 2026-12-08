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
    console.log("favfood");

let favnum = (document.getElementById("num").value);
console.log("favenum")

//create an emty var that will hold the number
//when your var is going to hold text then set a defult to be an emty string
let numMessage = "";

let favani = (document.querySelector('input[name="animal"]:checked').value);
console.log(favani);

let aniMessage;

//logic for the number message
if(favnum<15){
    numMessage = "wow! you dont have much of an appetite!";
    console.log("numMessage")
}else if(favnum>50){
    numMessage ="you have a healthy appatite!";
}else{
    numMessage = "you are golden!"
}

if(favani=="ani"){
    aniMessage= "animal!";
}else if(favani=="gam"){
    aniMessage = "video game!";
}else if(favani=="color"){
    aniMessage = "my favourte color!";
}

//send new text to output div
document.getElementById("output").innerHTML = `<p>my fav food is also  ${favnum} ${favfood}!! lets eat some! ${numMessage}
${aniMessage}</p>`;

}