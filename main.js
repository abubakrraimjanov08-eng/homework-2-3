let count = 0;

let counter = document.getElementById("counter");
let btnClick = document.getElementById("btnClick");
let btnReset = document.getElementById("btnReset");

btnClick.addEventListener("click", function(){
    count++;
    counter.textContent = count;
});

btnReset.addEventListener("click", function(){
    count = 0;
    counter.textContent = count;
});

let box = document.getElementById("box");

box.addEventListener("mouseover", function(){
    box.style.backgroundColor = "green";
    box.textContent = "Мышь наведена";
});

box.addEventListener("mouseout", function(){
    box.style.backgroundColor = "lightgray";
    box.textContent = "Наведи на меня";
});

let citySelect = document.getElementById("citySelect");
let cityText = document.getElementById("cityText");

citySelect.addEventListener("change", function(){
    cityText.textContent = "Вы выбрали: " + citySelect.value;
});