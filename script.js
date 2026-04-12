const weekUl = document.createElement('ul');
document.body.appendChild(weekUl);
const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

for (let index = 0; index < weekDays.length; index++) {
    const day = weekDays[index];
    const dayList = document.createElement('li');
    dayList.innerText = day;
    weekUl.appendChild(dayList);
}

const daysUl = document.createElement('ul');
const monthDays = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

for (let index = 0; index < monthDays.length; index++) {
    const day = monthDays[index];
    const dayList = document.createElement('li');
    dayList.innerText = day;
    dayList.classList.add('day');
    daysUl.appendChild(dayList)
    if(day === 24 || day === 25 || day === 31){
        dayList.classList.add('holiday');
    }
    if(day === 4 || day === 11 || day === 18 || day === 25){
        dayList.classList.add('friday');
    }
}
document.body.appendChild(daysUl)

const button = document.createElement('button');
button.innerText = 'Holidays';
button.addEventListener("click", () => {
    const holidays = document.querySelectorAll('.holiday');

    holidays.forEach((holiday)=> {
        holiday.classList.toggle('vermelho');
    });
});
document.body.appendChild(button);

const fridayButton = document.createElement('button');
fridayButton.innerText = 'Sexta-feira';
let isActive = false;
let originalValues = [];

fridayButton.addEventListener("click", () => {
    const fridays = document.querySelectorAll('.friday');
    if(!isActive){
        fridays.forEach((friday) =>{
            originalValues.push(friday.innerText);
            friday.innerText = 'Sextou!'
        });
        isActive = true;
    } else {
        fridays.forEach((friday, index) =>{
            friday.innerText = originalValues[index];
        });
        isActive = false;
    }
});
document.body.appendChild(fridayButton);

const days = document.querySelectorAll('.day');
days.forEach(day => {
    day.addEventListener("mouseover", () => {
        day.style.fontSize = '20px';
    });
});
days.forEach((day) => {
    day.addEventListener("mouseout", ()=> {
        day.style.fontSize = '16px';
    });
});

const input = document.createElement('input');
document.body.appendChild(input);
const addButton = document.createElement('button');
addButton.innerText = 'Adicionar';
document.body.appendChild(addButton);

addButton.addEventListener('click', () => {
    const span = document.createElement('span');
    span.innerText = input.value;
    document.body.appendChild(span);    
});

const colorDiv = document.createElement('div');
colorDiv.className = 'color-div';
const r = Math.floor(Math.random() * 256);
const g = Math.floor(Math.random() * 256);
const b = Math.floor(Math.random() * 256);
colorDiv.style.backgroundColor = `rgb(${r}, ${g}, ${b}`;
document.body.appendChild(colorDiv);

let storageValue = '';
colorDiv.addEventListener("click", (event) => {
    storageValue = event.target.style.backgroundColor;
});

days.forEach((day) => {
    day.addEventListener('click', () => {
        day.style.backgroundColor = storageValue;
    });
});