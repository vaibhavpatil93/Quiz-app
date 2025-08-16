const next=document.querySelector(".next");
const questions=document.querySelector(".question");
const btns=document.querySelectorAll(".btn") ;
const restartBtn = document.querySelector(".restart");
const questiondataset=[
    {
        question:"which is largest animal in the world ?",
        answer:[
            {text:"shark",correct:false },
            {text:"blue whale",correct:true },
            {text:"elephant",correct:false },
            {text:"monkey",correct:false },
        ]
    },
    {
        question:"which is smallest continent  in the world ?",
        answer:[
            {text:"asia",correct:false },
            {text:"australia",correct:true },
            {text:"arctic",correct:false },
            {text:"africa",correct:false },
        ]
    },
    {
        question:"which is the smallest country in the world ?",
        answer:[
            {text:"vatican city",correct:true },
            {text:"buttan",correct:false },
            {text:"nepal",correct:false },
            {text:"india",correct:false },
        ]
    },
    {
        question:"which is largest desert in the world ?",
        answer:[
            {text:"kalhari ",correct:false },
            {text:"gobi",correct:false },
            {text:"sahara",correct:false },
            {text:"antarctica",correct:true },
        ]
    },
]
let currentquestion=0;
let score=0;
function showquestion(){
    let current=questiondataset[currentquestion];
    questions.innerText=current.question;
    btns.forEach((btn,ind) => {
        btn.innerText=current.answer[ind].text;
        btn.classList.remove("correct","wrong");
        btn.disabled=false;
        btn.onclick = () => checkanswer(ind);   
    });
    next.style.display="none";
}
function checkanswer(selectedIndex){
    let answers = questiondataset[currentquestion].answer;
    let correctIndex = answers.findIndex((ans) => ans.correct === true);
    btns.forEach((btn,ind)=>{
        btn.disabled=true;
        if(ind===correctIndex){
            btn.classList.add("correct");
        }else if(ind===selectedIndex){
            btn.classList.add("wrong");
        }
    });
    if(selectedIndex===correctIndex){
        score++;
    }
    next.style.display="block";

}
next.addEventListener("click",()=>{
     currentquestion++;
     if (currentquestion < questiondataset.length) {
         showquestion();
     } else {
         questions.innerText = `Quiz finished! Your score: ${score} / ${questiondataset.length}`;
         btns.forEach((btn) => (btn.style.display = "none"));
         next.style.display = "none";
         restartBtn.style.display = "block"; 
  }
})
restartBtn.addEventListener("click", () => {
  currentquestion = 0;
  score = 0;
  btns.forEach((btn) => {
    btn.style.display = "block";
    btn.classList.remove("correct", "wrong");
    btn.disabled = false;
  });
  next.style.display = "none";
  restartBtn.style.display = "none";
  showquestion();
});

showquestion();
