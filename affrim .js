let button = document.querySelector("#btn");
let para = document.querySelector("#affirmation");

button.addEventListener("click", () => {

para.innerText = "Loading positivity...";

fetch("https://api.adviceslip.com/advice")

.then(res => res.json())

.then(data => {
    para.innerText = data.slip.advice;
})

.catch(error => {
    para.innerText = "Something went wrong!";
    console.log(error);
});

});