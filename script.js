let num1 = Math.floor(Math.random() * 6) + 1;
let num2 = Math.floor(Math.random() * 6) + 1;

console.log(num1);
console.log(num2);

document.getElementById("img1").src = "images/dice"+[num1]+".png";
document.getElementById("img2").src = "images/dice"+[num2]+".png";

if(num1 > num2){
    document.firstElementChild.lastElementChild.querySelector(".container h1").innerHTML = "Player 1 Wins!";
}else if(num1<num2){
    document.firstElementChild.lastElementChild.querySelector(".container h1").innerHTML = "Player 2 Wins!";
}else{
    document.firstElementChild.lastElementChild.querySelector(".container h1").innerHTML = "Draw!";

}