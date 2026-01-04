var form = document.getElementById("contact-form");
var statusMessage = document.getElementById("status-message");

async function handleSubmit(event) {
    event.preventDefault();

    var data = new FormData(event.target);

    fetch(event.target.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            // PROFESSIONAL SUCCESS MESSAGE
            statusMessage.innerHTML = "Thank you! Your message has been sent successfully.";
            statusMessage.className = "status-popup show";
            
            form.reset();

            setTimeout(function(){ 
                statusMessage.className = statusMessage.className.replace("show", ""); 
            }, 4000); // Increased to 4 seconds so they have time to read it
        } else {
            // PROFESSIONAL ERROR MESSAGE
            statusMessage.innerHTML = "Unable to send message. Please try again later.";
            statusMessage.className = "status-popup show error";
            
            setTimeout(function(){ 
                statusMessage.className = statusMessage.className.replace("show", ""); 
            }, 4000);
        }
    }).catch(error => {
        statusMessage.innerHTML = "Network error. Please check your connection.";
        statusMessage.className = "status-popup show error";
        
        setTimeout(function(){ 
            statusMessage.className = statusMessage.className.replace("show", ""); 
        }, 4000);
    });
}

form.addEventListener("submit", handleSubmit);