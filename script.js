let boxes=document.querySelectorAll(".box")
let resbtn=document.querySelector("#resbtn")
let msgcontainer=document.querySelector(".msg-container")
const msg = document.getElementById("msg");

let newbtn=document.querySelector("#newbtn")

let turnO=true;

let winningpatterns=[
    [0,1,2],
    [3,4,5,],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]


boxes.forEach((box) => {
    box.addEventListener("click", () => {
      console.log("box was clicked");
    if(turnO){
        box.innerText="O";
        turnO=false;
    } else{
        box.innerText="X";
        turnO=true;
    }
    box.disabled=true;
    checkwinner();
    });
  });
  

let checkwinner = () => {
    for (let pattern of winningpatterns) {
      let pos1 = boxes[pattern[0]].innerText;
      let pos2 = boxes[pattern[1]].innerText;
      let pos3 = boxes[pattern[2]].innerText;
  
      if (pos1 != "" && pos2 != "" && pos3 != "") {
        if (pos1 === pos2 && pos2 === pos3) {
          console.log("winner",pos1);
          showWinner(pos1);
        }
      }
    }
  };

  let disabled=()=>{
    for(let box of boxes){
      box.disabled=true;
    }
  };
  let enable=()=>{
    for(let box of boxes){
      box.disabled=false;
      box.innerText=""
    }
  };
 
  let showWinner=(winner)=>{
    msg.innerText = `Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
disabled();
  };

  let resetgame=()=>{
    turnO=true;
    enable();
    msgcontainer.classList.add("hide");

  }
  
  newbtn.addEventListener("click",resetgame)
  resbtn.addEventListener("click",resetgame)
