// LOADER
window.addEventListener("load",()=>{
  setTimeout(()=>{
    document.getElementById("loader").style.display="none";
    document.getElementById("app").classList.remove("hidden");
  },3000);
});

// STATE
let scoreA=0, scoreB=0, servingTeam="A", serverNumber=1;
let actions=[];

// DOM
const scoreAEl=document.getElementById("scoreA");
const scoreBEl=document.getElementById("scoreB");
const servingTeamEl=document.getElementById("servingTeam");
const serverNumberEl=document.getElementById("serverNumber");
const teamA=document.getElementById("teamA");
const teamB=document.getElementById("teamB");
const rulesWrapper=document.getElementById("rulesWrapper");

// UI
function updateUI(){
  scoreAEl.textContent=scoreA;
  scoreBEl.textContent=scoreB;
  servingTeamEl.textContent=servingTeam==="A"?"Team A":"Team B";
  serverNumberEl.textContent=serverNumber;
  teamA.classList.toggle("serving",servingTeam==="A");
  teamB.classList.toggle("serving",servingTeam==="B");
}

function saveState(){
  actions.push({scoreA,scoreB,servingTeam,serverNumber});
}

// GAME LOGIC
function scorePoint(team){
  if(team!==servingTeam)return;
  saveState();
  team==="A"?scoreA++:scoreB++;
  updateUI();
}

function loseRally(team){
  if(team!==servingTeam)return;
  saveState();
  if(serverNumber===1) serverNumber=2;
  else{
    serverNumber=1;
    servingTeam=servingTeam==="A"?"B":"A";
  }
  updateUI();
}

function resetMatch(){
  scoreA=0;scoreB=0;servingTeam="A";serverNumber=1;
  updateUI();
}

function undo(){
  if(!actions.length)return;
  const s=actions.pop();
  scoreA=s.scoreA;scoreB=s.scoreB;
  servingTeam=s.servingTeam;serverNumber=s.serverNumber;
  updateUI();
}

// MODALS
function openRules(){document.getElementById("rulesModal").style.display="flex";}
function closeRules(){document.getElementById("rulesModal").style.display="none";}
function openCourtGuide(){document.getElementById("courtModal").style.display="flex";}
function closeCourtGuide(){document.getElementById("courtModal").style.display="none";}

// RULE TEXT (SAME STRUCTURE, SIMPLE TRANSLATION)
const rules = {
  en:[
    ["1️⃣ What is Pickleball?","Pickleball is a paddle sport played on a court similar to badminton. It can be played as singles (1 vs 1) or doubles (2 vs 2)."],
    ["2️⃣ Objective of the Game","The goal is to score points while serving and win the game by reaching the required score first."],
    ["3️⃣ How to Start the Game","One team starts serving. In doubles, only one player serves first at the start of the game."],
    ["4️⃣ Serving Rules","Serve must be underhand. Paddle hits ball below waist. Serve diagonally cross-court. Both feet behind baseline."],
    ["5️⃣ Scoring System","Only the serving team can score points. If receiving team wins rally, serve changes."],
    ["6️⃣ Server Numbers (Doubles)","Each team has Server 1 and Server 2. Server 1 loses rally → Server 2 serves. Server 2 loses rally → Side Out."],
    ["7️⃣ Side Out","Side out means the serve switches to the other team. New team always starts with Server 1."],
    ["8️⃣ Double Bounce Rule","After the serve, the ball must bounce once on each side before volleys."],
    ["9️⃣ Non-Volley Zone (Kitchen)","Players cannot volley the ball while standing inside the kitchen."],
    ["🔟 Faults (Faul)","Ball out of bounds, net fault on serve, volley inside kitchen, breaking serve rules."],
    ["1️⃣1️⃣ Winning the Game","Game is played to 11 points. Team must win by 2 points."]
  ],
  hi:[
    ["1️⃣ Pickleball kya hai?","Pickleball ek paddle game hai jo badminton jaise court par khela jata hai. Ye singles ya doubles me hota hai."],
    ["2️⃣ Game ka Objective","Serve karte time points score karna aur pehle winning score tak pahunchna."],
    ["3️⃣ Game kaise start hota hai","Ek team serve se game start karti hai. Doubles me sirf ek player pehle serve karta hai."],
    ["4️⃣ Serve Rules","Serve underhand hona chahiye. Ball kamar ke neeche hit hoti hai. Serve diagonal hota hai."],
    ["5️⃣ Scoring System","Sirf serving team hi point leti hai. Receiving team rally jeete to serve change hota hai."],
    ["6️⃣ Server Numbers","Har team me Server 1 aur Server 2 hote hain. Server 2 haar jaye to side out hota hai."],
    ["7️⃣ Side Out","Side out ka matlab serve doosri team ko mil jata hai."],
    ["8️⃣ Double Bounce Rule","Serve ke baad ball dono side ek-ek baar bounce karni chahiye."],
    ["9️⃣ Kitchen Rule","Kitchen ke andar khade ho kar volley allowed nahi hoti."],
    ["🔟 Faul","Ball bahar jana, serve me net lagna, kitchen volley, galat serve."],
    ["1️⃣1️⃣ Jeetna","Game 11 points ka hota hai aur 2 point ki lead zaroori hoti hai."]
  ]
};

function setLang(lang){
  document.getElementById("btn-en").classList.remove("active");
  document.getElementById("btn-hi").classList.remove("active");
  document.getElementById(`btn-${lang}`).classList.add("active");

  rulesWrapper.innerHTML="";
  rules[lang].forEach(r=>{
    const div=document.createElement("div");
    div.className="rule-card";
    div.innerHTML=`<b>${r[0]}</b><br>${r[1]}`;
    rulesWrapper.appendChild(div);
  });
}

// INIT
setLang("en");
updateUI();
