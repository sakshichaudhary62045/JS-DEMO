//Start Game
let name = prompt("Enter your name:");
let health = 100;
let score = 0;
alert("Welcome " + name + "\nYou are lost in a jungle");

//First Decision
let choice1 = prompt("choose: Food / Explore / Rest");
if (choice1 === "food"){
    health += 20;
    score += 10;
    alert("you found food + 20");
    }else if (choice1 === "explore"){let input = document.createElement("input");
        let event = Math.floor(Math.random() * 3);
        if (event === 0){
            health -= 30;
            alert("Snake attack! Health -30");
        }else if(event === 1){
            health += 20;
            alert("found water! Health +20");
        }else{
            alert("Nothing happened");
        } 
    }else if(choice1 === "rest"){
        health += 10;
        alert("you rested.health +10");
    }

//health check
    if (health <= 0){
        alert("Game Over");
    }

//River Decision
let choice2 = prompt("you see a river: drink/ignore/follow");
if(choice2 === "follow"){
    let luck = Math.random();
    if (luck > 0.5){
    alert("you escaped!");    
    alert("final score:" +score);
}else{
     alert("No escape, continue...");
}    
}

//Animal Encounter
let choice3 = prompt("danger! choice:Run / Hide / Fight");
if (choice3 === "run"){
    health -= 20;
    alert("you ran away. Health -20");
}else if (choice3 === "hide"){
    score += 10;
    alert("you hide safely.score +10");
} else if (choice3 === "fight"){
    let fight = Math.random();
    if (fight > 0.5){
        score += 20;
        alert("you won the fight! score +20");
    }else{
        health -= 40;
        alert("you lost the fight! Health - 40");
    }
}

//Final check
if (health <= 0){
    alert("Game Over");
}else{
    alert("you Survived")
}

//Final Result
alert(
    "player: " + name + "\nHealth: " + health + "\nScore: " + score
);

