let btn=document.querySelector('button');
let div=document.querySelector('div');
let h1=document.querySelector('div h1');
let main=document.querySelector('main');

const iplTeams = [
  {
    team: "CSK",
    name: "Chennai Super Kings",
    primary: "#F9CD05",   // Official Yellow
    secondary: "#1C1C1C", // Dark Navy/Black accent
    text: "#1C1C1C"       // Best on yellow
  },
  {
    team: "MI",
    name: "Mumbai Indians",
    primary: "#004BA0",   // MI Blue
    secondary: "#D1AB3E", // Gold
    text: "#FFFFFF"
  },
  {
    team: "RCB",
    name: "Royal Challengers Bangalore",
    primary: "#D71920",   // RCB Red
    secondary: "#000000", // Black
    text: "#FFFFFF"
  },
  {
    team: "KKR",
    name: "Kolkata Knight Riders",
    primary: "#3A225D",   // Purple
    secondary: "#D4AF37", // Gold
    text: "#FFFFFF"
  },
  {
    team: "SRH",
    name: "Sunrisers Hyderabad",
    primary: "#F26522",   // Orange
    secondary: "#000000", // Black
    text: "#FFFFFF"
  },
  {
    team: "RR",
    name: "Rajasthan Royals",
    primary: "#E91E63",   // Pink
    secondary: "#254AA5", // Royal Blue
    text: "#FFFFFF"
  },
  {
    team: "DC",
    name: "Delhi Capitals",
    primary: "#17479E",   // Blue
    secondary: "#C8102E", // Red
    text: "#FFFFFF"
  },
  {
    team: "PBKS",
    name: "Punjab Kings",
    primary: "#C41E3A",   // Deep Red
    secondary: "#B5B5B5", // Silver
    text: "#FFFFFF"
  },
  {
    team: "LSG",
    name: "Lucknow Super Giants",
    primary: "#00B4D8",   // Light Blue
    secondary: "#F77F00", // Orange
    text: "#002244"       // Dark text works better
  },
  {
    team: "GT",
    name: "Gujarat Titans",
    primary: "#0A1D37",   // Dark Navy
    secondary: "#C9A227", // Gold
    text: "#FFFFFF"
  }
];


btn.addEventListener('click',function(){
    let a=Math.floor(Math.random()*iplTeams.length);
div.innerHTML=`<h1>${iplTeams[a].team}</h1><br> <h1>${iplTeams[a].name}</h1><br>`;

div.style.backgroundColor=iplTeams[a].primary;
h1.style.color=iplTeams[a].text;
main.style.backgroundColor=iplTeams[a].secondary;


})