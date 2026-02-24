
var img1=document.querySelectorAll("img")[0];
var img2=document.querySelectorAll("img")[1];
var random1=Math.floor(Math.random()*6)+1;
var random2=Math.floor(Math.random()*6)+1;
var newimg1="dice"+random1+".png";
var newimg2="dice"+random2+".png";
img1.setAttribute("src",newimg1);
img2.setAttribute("src",newimg2);
var head=document.querySelector("h1");
if(random1>random2){
head.innerHTML="🚩Player 1 Wins"
}
else if(random1<random2){
head.innerHTML="Player 2 Wins🚩"
}
else{
   head.innerHTML="Draw!"
}