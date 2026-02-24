fetch('https://your-api-url.onrender.com/')
.then(r=>r.text())
.then(t=>document.getElementById('data-area').innerText=t)
.catch(console.error);