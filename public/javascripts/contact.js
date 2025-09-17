const userName = document.getElementById('name');
const userEmail = document.getElementById('email');
const userMessage = document.getElementById('message');
const submitBtn = document.getElementById('submit-btn');

submitBtn.addEventListener('click', async ()=>{
    submitBtn.textContent = 'Sending...';
    const response = await fetch('https://sheetdb.io/api/v1/kl4c5itkyu82j', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            data: [
                {
                    'Name': userName.value,
                    'Email': userEmail.value,
                    'Message': userMessage.value
                }
            ]
        })
    });
    if(response.ok){
        userName.value = userEmail.value = userMessage.value = '';
        submitBtn.textContent = 'Sent Successfully';
        submitBtn.style.background = "#000"
    }else{
        submitBtn.textContent = 'Message Failed';
        submitBtn.style.background = "#f00"
    }
})