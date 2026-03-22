const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startgamemodal = document.querySelector('.start-game');
const gameovermodal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');

const highscoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');



const blockheight = 50;
const blockwidth = 50;

let highscore= localStorage.getItem('highscore') || 0;
highscoreElement.innerText = highscore;
let score = 0
let time =`00-00`


const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);


let intervalId = null;
let timeIntervalId = null;

let food = {x:Math.floor(Math.random() * rows), y:Math.floor(Math.random() * cols)}
const blocks = [];
let snake = [ { x:1,y:3}]

let direction = 'down'; 

for (let row = 0; row < rows; row++){
    for(let col = 0; col < cols; col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
       // block.innerText = `${row},${col}`;
       blocks[ `${row},${col}` ] = block;

        
    }
}   
function render(){
    let head = null;

    if (direction === "left"){
        head ={x: snake[0].x,y: snake[0].y-1}
    } else if (direction === "right"){
        head ={x: snake[0].x,y: snake[0].y+1}
    } else if (direction === "down"){
    head = { x: snake[0].x + 1, y: snake[0].y }  // x increases = move down
    } else if (direction === "up"){
    head = { x: snake[0].x - 1, y: snake[0].y }  // x decreases = move up
    }
    // wall collision

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
    clearInterval(intervalId);

    modal.style.display = "flex";
    startgamemodal.style.display = "none";
    gameovermodal.style.display = "flex";
    return;
    }    


    //for remove old snake
    snake.forEach(segment => {
        blocks[ `${segment.x},${segment.y}` ].classList.remove('fill');
    });

    document.querySelectorAll('.food').forEach(el=> {
        el.classList.remove('food');
    });
    //food logic
     if (head.x === food.x && head.y === food.y){
         food = {
            x:Math.floor(Math.random() * rows), 
            y:Math.floor(Math.random() * cols)
     };
      
        score +=10;
        scoreElement.innerText = score;

        if(score > highscore){
            highscore = score;
            localStorage.setItem('highscore', highscore .toString());
        }

     } else {
        snake.pop();}

     

        snake.unshift(head);
     
    
// draw new snake
    snake.forEach(segment => {
        blocks[ `${segment.x},${segment.y}` ].classList.add('fill');
    });
    //draw food
    blocks[ `${food.x},${food.y}` ].classList.add('food');

}
 //intervalId = setInterval(render , 400);

startButton.addEventListener('click', () => {
    modal.style.display = "none";
    clearInterval(intervalId);
    score = 0;
    scoreElement.innerText = score;
    intervalId = setInterval( render , 400);
    timeIntervalId = setInterval(() => {
        let [minutes, seconds] = time.split('-').map(Number); //destructing time string into minutes and seconds
    if(seconds == 59){
    minutes += 1;
    seconds = 0;
    } else {
    seconds += 1;
    }  
    time = `${minutes}-${seconds}`
    timeElement.innerText = time;
    },1000);
});

restartButton.addEventListener("click", restartgame);

function restartgame(){


    blocks[ `${food.x},${food.y}` ].classList.remove('food');
        snake.forEach(segment => {
            blocks[ `${segment.x},${segment.y}` ].classList.remove('fill');
        });
    
         score = 0;
         scoreElement.innerText = score;
         time = `00-00`;
         timeElement.innerText = time;
         highscoreElement.innerText = highscore; 

    modal.style.display = "none";
    snake = [ {x:1,y:3 }]
    food = {x:Math.floor(Math.random() * rows),
            y:Math.floor(Math.random() * cols)
        };

   //score = 0;
    //scoreElement.innerText = score;
    clearInterval(intervalId);
   // intervalId = setInterval(render,400);
    }

/*arrowup*/
addEventListener("keydown",(event) => {
    if(event.key === "ArrowUp"){
        direction = "up";
    }else if(event.key === "ArrowDown"){
        direction = "down";
    }else if(event.key === "ArrowLeft"){
        direction = "left";
    }   else if(event.key === "ArrowRight"){
        direction = "right";
    }

});