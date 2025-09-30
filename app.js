function getAdvices(){
    fetch("https://api.adviceslip.com/advice") 
        .then(response => response.json())
        .then(data => {
         let adviceText=data.slip.advice;   
        document.getElementById('advice').textContent = adviceText;
        })
    
    }