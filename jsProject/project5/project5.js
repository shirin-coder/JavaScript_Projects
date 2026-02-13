
const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const income = document.getElementById('income');
    const amount = parseInt(income.value);

    const result = document.querySelector('h2');
    let totalTax = 0,a,a1,b1;
    if(amount <= 1200000){
        totalTax = 0;
    }
    else if(amount <= 1600000){
        totalTax = (amount-1200000)*0.15;
    }
    else if(amount <= 2000000)
    {

        a = amount - 1200000;
        a1 = (a-300000) * 0.15;
        b1 = (a - 400000) * 0.20;
        totalTax = a1+b1;
    }

    result.textContent = `Total Tax: ${totalTax}`;


})