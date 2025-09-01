
let input = document.getElementById('inputBox');
function insert(value){input.value = input.value + value;
    
}
// clear 
function clearAll(){input.value = '';}
// deleteone 
function deleteOne(){input.value = input.value.slice(0,-1)}
function calculate(){try{input.value = eval(input.value)}
catch{input.value = 'Error'}}

