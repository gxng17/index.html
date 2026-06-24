function calculate() {
    const P = parseFloat(document.getElementById('amount').value);
    const y = parseFloat(document.getElementById('years').value) || 0;
    const m = parseFloat(document.getElementById('months').value) || 0;
    const rate = parseFloat(document.getElementById('rate').value) / 100;
    
    const n = (y * 12) + m;
    const r = rate / 12;

    if (P > 0 && n > 0) {
        const x = Math.pow(1 + r, n);
        const monthly = (P * x * r) / (x - 1);
        const total = monthly * n;
        
        document.getElementById('res-monthly').innerText = `$${monthly.toFixed(2)}`;
        document.getElementById('res-m-interest').innerText = `$${((total - P) / n).toFixed(2)}`;
        document.getElementById('res-total-interest').innerText = `$${(total - P).toFixed(2)}`;
        document.getElementById('res-total-amount').innerText = `$${total.toFixed(2)}`;
    } else {
        alert("Please enter valid positive numbers!");
    }
}