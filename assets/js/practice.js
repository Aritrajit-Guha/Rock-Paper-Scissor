let user_score=0;
let comp_score=0;

const msg=document.querySelector("#msg");
const userScore_para=document.querySelector("#user-score");
const compScore_para=document.querySelector("#comp-score");
const choices=document.querySelectorAll(".choice");
const themeToggle = document.querySelector("#theme-toggle");
const htmlElement = document.documentElement; // This is the <html> tag
const themeIcon = document.querySelector("#theme-icon"); // Select the span for the icon

// Function to apply theme based on stored preference or system default
const applyTheme = () => {
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
        htmlElement.setAttribute('data-theme', storedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        htmlElement.setAttribute('data-theme', 'dark'); // Set theme to dark
    } else {
        htmlElement.setAttribute('data-theme', 'light'); // Set theme to light
    }
    // Update icon based on the theme that was just applied
    const currentTheme = htmlElement.getAttribute('data-theme');
    if (themeIcon) {
        themeIcon.innerText = currentTheme === 'dark' ? '🌙' : '☀️';
    }
};

// Apply theme on page load
applyTheme();
 
// Game logic starts here
const getcomp_choice = () => {
    const options=["rock","paper","scissor"];
    const rando=Math.floor(Math.random()*3);
    return options[rando];
}
const drawGame=()=>{
    msg.innerText="Its a Draw! Try Again";
    msg.style.backgroundColor="gray";
}
const ShowWinner=(userWin,userChoice,compChoice)=>{
    if(userWin==true){
        user_score++;
        userScore_para.innerText=user_score;
        msg.innerText=`Yay! You Won ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        comp_score++;
        compScore_para.innerText=comp_score;
        msg.innerText=`Oh no! You Lost ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
    const compChoice=getcomp_choice();
    if(userChoice==compChoice){
        drawGame();
    }
    else{
        let userWin=false;
        if(userChoice==="rock" && compChoice==="scissor" ||
            userChoice==="scissor" && compChoice==="paper" ||
            userChoice==="paper" && compChoice==="rock"){
                userWin=true;
            }
        ShowWinner(userWin,userChoice,compChoice);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    let currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    // Update icon based on new theme
    if (themeIcon) {
        themeIcon.innerText = newTheme === 'dark' ? '🌙' : '☀️';
    }
});

// Tap Counter Logic
let tapCount = 0;
const tapCounterBtn = document.querySelector("#tap-counter-btn");
const tapCountSpan = document.querySelector("#tap-count");

tapCounterBtn.addEventListener("click", () => {
    tapCount++;
    tapCountSpan.innerText = tapCount;
});

