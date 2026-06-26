// ===== 基本變數 =====

const holes = document.querySelectorAll(".hole");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const popup = document.getElementById("popup");
const finalScoreEl = document.getElementById("finalScore");
const restartBtn = document.getElementById("restartBtn");
const highScoreEl = document.getElementById("highScore");
const gameBoard = document.querySelector(".board");

let score = 0;
let time = 30;
let gameRunning = false;
let lastHole = null;

// 最高分
let highScore = localStorage.getItem("whackHigh") || 0;
highScoreEl.textContent = highScore;

// ===== 隨機工具 =====

function randomHole(){
const index = Math.floor(Math.random() * holes.length);
const hole = holes[index];

if(hole === lastHole){
return randomHole();
}

lastHole = hole;
return hole;
}

// ===== 隨機種類 =====

function randomType(){
const rand = Math.random();

if(rand < 0.7) return "normal";
if(rand < 0.9) return "gold";
return "bomb";
}

// ===== 顯示地鼠 =====

function popMole(){

const hole = randomHole();
const mole = hole.querySelector(".mole");

const type = randomType();

// 清除狀態
mole.classList.remove("gold", "bomb");

// 設定種類
if(type === "gold") mole.classList.add("gold");
if(type === "bomb") mole.classList.add("bomb");

hole.classList.add("active");

setTimeout(() => {
hole.classList.remove("active");
}, 800);

}

// ===== 點擊 =====

holes.forEach(hole => {

hole.querySelector(".mole").addEventListener("click", (e) => {

if(!gameRunning) return;

const parent = hole;
const mole = hole.querySelector(".mole");

// 爆炸特效
createEffect(e.pageX, e.pageY);

if(mole.classList.contains("gold")){
score += 3;
floatText(e.pageX, e.pageY, "+3", "gold");
}

else if(mole.classList.contains("bomb")){
score -= 2;
floatText(e.pageX, e.pageY, "-2", "red");

// 震動
gameBoard.classList.add("shake");
setTimeout(() => gameBoard.classList.remove("shake"), 300);
}

else{
score += 1;
floatText(e.pageX, e.pageY, "+1", "white");
}

scoreEl.textContent = score;

mole.classList.remove("gold", "bomb");

});
});

// ===== 特效 =====

function createEffect(x,y){

const el = document.createElement("div");
el.classList.add("explode");

el.style.left = x + "px";
el.style.top = y + "px";

document.body.appendChild(el);

setTimeout(() => el.remove(), 400);

}

// ===== 飄字 =====

function floatText(x,y,text,color){

const el = document.createElement("div");

el.classList.add("float-text");
el.innerText = text;

el.style.left = x + "px";
el.style.top = y + "px";
el.style.color = color;

document.body.appendChild(el);

setTimeout(() => el.remove(), 1000);

}

// ===== 遊戲時間 =====

function startGame(){

score = 0;
time = 30;
gameRunning = true;

scoreEl.textContent = score;
timeEl.textContent = time;

popup.classList.add("hidden");

let moleTimer = setInterval(popMole, 900);

let countdown = setInterval(() => {

time--;

timeEl.textContent = time;

if(time <= 0){

clearInterval(moleTimer);
clearInterval(countdown);

endGame();

}

}, 1000);

}

// ===== 結束遊戲 =====

function endGame(){

gameRunning = false;

popup.classList.remove("hidden");

finalScoreEl.textContent = score;

// 更新最高分
if(score > highScore){
highScore = score;
localStorage.setItem("whackHigh", highScore);
highScoreEl.textContent = highScore;
}

}

// ===== 按鈕 =====

startBtn.addEventListener("click",()=>{

ruleModal.classList.add("show");
restartBtn.addEventListener("click", startGame);
});


const ruleModal = document.getElementById("ruleModal");
const ruleStart = document.getElementById("ruleStart");
const countdown = document.getElementById("countdown");
