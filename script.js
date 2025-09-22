var msg = "Sign up to receive our newsletter for 10% off!"

function updateMessage(){
    var update = document.getElementById("message");
    update.textContent = msg;

}



function calArea(){
    var width = parseFloat(document.getElementById("width").value);
    var height = parseFloat(document.getElementById("height").value);

    var area = width * height;

    if(isNaN(width) || isNaN(height)){
        document.getElementById("areaResult").textContent = "Enter values - width and height";
        return;
    }
    
    document.getElementById("areaResult").textContent = "Area = " + area;
}

updateMessage();

// Add click event listener to the button
document.getElementById("areaSubmitBtn").addEventListener("click", calArea);

