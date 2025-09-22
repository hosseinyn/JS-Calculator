let data = "";
const output = document.querySelector('.output');
const history_message = document.getElementById('history-message');
const history_box = document.querySelector('.history');
const percent_box = document.querySelector(".percent");
const percent_number_input = document.getElementById("p-number");
const percent_number_o_input = document.getElementById("p-number-o");

const allowed = ['0' , '1' , '2' , '3' , '4' , '5' , '6' , '7' , '8' , '9 ', '(' , ')' , '%']

function calculate(input) {
    try {
        if (input.includes('×')) {
            input = input.replace(/×/g, '*');
        }
    
        if (input.includes('^')) {
            input = input.replace(/\^/g, '**');
            input = input.replace(/(\d+)\*\*\((\d+)\)/g, 'Math.pow($1, $2)');
        }
        let result = eval(input);
        saveToHistory(output.value, result);
        output.value = result;
    } catch {
        result = '';
        output.value = "\n Error!";
        }
    }


    if (output.value === "undefined" || isNaN(output.value)) {
        output.value = "Error!";
    }


function saveToHistory(calculate,result) {

    let newHistory = document.createElement('div');
    let text = calculate + ' = ' + result
    newHistory.textContent = text;

    history_box.appendChild(newHistory);

    history_message.style.fontSize = '1.5rem';
    history_message.textContent = 'History';
}

function calculatePercent() {
    let result = (percent_number_o_input.value * percent_number_input.value) / 100;
    alert("Ouput = " + result);
}


function Write(btn) {
    switch (btn) {
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
        case '.':
        case '(':
        case ')':
            data = output.value + btn;
            output.value = data;
            break;
        case '+':
        case '-':
        case '×':
        case '^':
        case '÷':
            if (output.value === '') {
                return;
            } else if (!allowed.includes(output.value.slice(-1))) {
                output.value = output.value.slice(0, -1) + btn;
            }
            else {
                data = output.value + btn;
                output.value = data;
            }
            break;
        case 'c':
            data = '';
            output.value = data;
            break;
        case 'del':
            data = data.slice(0, -1);
            output.value = data;
            break;
        case '=':
            calculate(output.value);
            break;
        default:
            break;
    }
}


document.addEventListener('keydown', (key) => {
    if(key.key == "Enter" || key.key == '='){
        calculate(output.value);
    } else if(key.key == 'Backspace'){
        document.getElementById("del").click();
    } else if(key.key == 'Delete'){
        document.getElementById("c").click();
    } else if(key.key == 'h'){
        openHistory();
    } else if(key.key == 'c'){
        closeHistory();
    }

    switch (key.key) {
        case '0':
            document.getElementById("0").click();
            break;
        case '1':
            document.getElementById("1").click();
            break;
        case '2':
            document.getElementById("2").click();
            break;
        case '3':
            document.getElementById("3").click();
            break;
        case '4':
            document.getElementById("4").click();
            break;
        case '5':
            document.getElementById("5").click();
            break;
        case '6':
            document.getElementById("6").click();
            break;
        case '7':
            document.getElementById("7").click();
            break;
        case '8':
            document.getElementById("8").click();
            break;
        case '9':
            document.getElementById("9").click();
            break;
        case '+':
            document.getElementById("+").click();
            break;
        case '.':
            document.getElementById(".").click();
            break;
        case '(':
            document.getElementById("(").click();
            break;
        case ')':
            document.getElementById(")").click();
            break;
        case '-':
            document.getElementById("-").click();
            break;
        case '*':
            document.getElementById("*").click();
            break;
        case '/':
            document.getElementById("/").click();
            break;
        case '^':
            document.getElementById("^").click();
            break;
        case '%':
            document.getElementById("%").click();
            break;
        case 'p':
            document.getElementById("^").click()
            break;

        default:
            break;
    }

  }, false);



output.addEventListener('input' , (event) => {
    let value = event.target.value;
    let lastCh = value.charAt(value.length - 1);

    if(event.target.value == '' && !allowed.includes(word.event)){
        word.target.value = ''
    }
})


function openHistory(){
    history_box.style.visibility = 'visible';
    history_box.style.opacity = '1';
}

function closeHistory(){
    history_box.style.visibility = 'hidden';
    history_box.style.opacity = '0';
}

function openPercent(){
    percent_box.style.visibility = 'visible';
    percent_box.style.opacity = '1'
}

function closePercent(){
    percent_box.style.visibility = 'hidden';
    percent_box.style.opacity = '0';
}