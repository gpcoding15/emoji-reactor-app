const btns = document.querySelectorAll(".emoji-btn")

const updateCount = (button) => {
    const countElement =  button.querySelector('.count');
    const splittedCountElement = countElement.textContent.split("/")
    const current = Number(splittedCountElement[0]);
    
    if(current < 10) {
        countElement.textContent = (current + 1) + "/" + splittedCountElement[1];
    }

}

btns.forEach((btn)=> {btn.addEventListener("click",() => (updateCount(btn)))})

