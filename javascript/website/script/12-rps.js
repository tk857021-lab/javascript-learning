
      let score = JSON.parse(localStorage.getItem("score"))
      ||  {
          wins: 0,
          losses: 0,
          ties: 0,
        };
        
        updateScoreElement();
       /*
      if (score === null) {
        score = {
          wins: 0,
          losses: 0,
          ties: 0,
        };
      }*/

        document.querySelector('.js-rock-button').addEventListener('click', () => {
          playGame("rock");
        });

        document.querySelector('.js-paper-button').addEventListener('click', () => {
          playGame("paper");
        });

        document.querySelector('.js-scissors-button').addEventListener('click', () => {
          playGame("scissors");
        });

         document.querySelector('.js-reset-score-button').addEventListener('click', () => {
        resetScore();
      });
      document.querySelector('.js-auto-play-button').addEventListener('click', () => {
        autoPlay();
      });

      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'r') {
          playGame("rock"); 
        }else if (event.key === 'p') {
          playGame("paper");
        }else if (event.key === 's') {
          playGame("scissors");
        } 
      }); 

      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'a') {
          autoPlay(); 
        }
      });

      document.body.addEventListener('keydown', (event) => {
        if (event.key === 'Backspace') {
          resetScore(); 
        }
      });

      function playGame(playerMove) {
        const computerMove = PickComputerMove();
        let result = "";

        if (playerMove === "scissors") {
          if (computerMove === "rock") {
            result = "you loss";
          } else if (computerMove === "paper") {
            result = "you win";
          } else if (computerMove === "scissors") {
            result = "tie";
          }
        } else if (playerMove === "rock") {
          if (computerMove === "rock") {
            result = "tie";
          } else if (computerMove === "paper") {
            result = "you loss";
          } else if (computerMove === "scissors") {
            result = "you win";
          }
        } else if (playerMove === "paper") {
          if (computerMove === "rock") {
            result = "you win";
          } else if (computerMove === "paper") {
            result = "you tie";
          } else if (computerMove === "scissors") {
            result = "you loss";
          }
        }

        if (result === "you win") {
          score.wins += 1;
        } else if (result === "you loss") {
          score.losses += 1;
        } else if (result === "you tie") {
          score.ties += 1;
        }

        localStorage.setItem("score", JSON.stringify(score));

        updateScoreElement();
        
         document.querySelector('.js-result')
        .innerHTML = result;

        
        document.querySelector('.js-pick')
        .innerHTML = `You picked 
           <img src="image/${playerMove}-emoji.png" class="move-icons"> 
           <img src="image/${computerMove}-emoji.png" class="move-icons">
           Computer picked`;

     
      }

      function updateScoreElement(){
        
        document.querySelector('.js-score')
        .innerHTML = `wins: ${score.wins} losses: ${score.losses} ties: ${score.ties}`;
      };
      
      

      function PickComputerMove() {
        const randomNum = Math.random();

        let computerMove = "";

        if (randomNum >= 0 && randomNum < 1 / 3) {
          computerMove = "rock";
        } else if (randomNum >= 1 / 3 && randomNum < 2 / 3) {
          computerMove = "paper";
        } else if (randomNum >= 2 / 3 && randomNum < 1) {
          computerMove = "scissors";
        }

        return computerMove;
      }

 
      let isAutoPlaying = false;
      let intervalId;

      function autoPlay(){
        if (!isAutoPlaying){
          intervalId = setInterval(() => {
          const playerMove = PickComputerMove();
          playGame(playerMove);
        },1000);
        isAutoPlaying = true;
        }else{
          clearInterval(intervalId);
          isAutoPlaying = false;
        }
       
      }

      function resetScore(){
        score.wins = 0;
        score.losses = 0;
        score.ties = 0;
        localStorage.removeItem("score");
        updateScoreElement();
        alert(`wins: ${score.wins} losses: ${score.losses} ties: ${score.ties}`);
      }


     