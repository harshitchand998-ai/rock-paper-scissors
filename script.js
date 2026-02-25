function playGame(userChoice){
    let userchoice = prompt('choose any rock, paper and scissor');
    let computerChoice;
    let randomNum = Math.random();
    if (randomNum == 0.33){
        computerChoice = "rock";
    }else if (randomNum == 0.68){
        computerChoice = "paper";
    }else{
        computerChoice = "scissor";
    }
    if (userchoice == computerChoice){
        let result = "Tie";
    }
    else if ((userchoice == "rock" && computerChoice == "paper") || (userchoice === 'paper' && computerChoice === "rock") || (userchoice === 'scissor' && computerChoice === "paper")){
        let result = "win"
    }else{
        let result = "lose";
    }
    console.log("user choice:", userchoice)
    console.log("computer choice:", computerChoice)

    document.getElementById("userChoice").innerText = "Your Choice: " + userChoice;
    document.getElementById("computerChoice").innerText = "Computer Choice: " + computerChoice;
    document.getElementById("resultText").innerText = result;}