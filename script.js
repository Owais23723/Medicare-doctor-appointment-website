
// Read More Button

document.getElementById("readMore").addEventListener("click", function() {

    let text = document.getElementById("moreText");

    if (text.style.display === "block") {
        text.style.display = "none";
        this.innerText = "Read More";
    } else {
        text.style.display = "block";
        this.innerText = "Read Less";
    }

});


// Contact Form

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("result").innerText =
        "Thank you " + name + "! Your message has been received.";

    this.reset();

});

// jQuery Animation

$(document).ready(function() {

    $("#readMore").click(function() {
        $("#moreText").slideToggle(500);
    });

    $(".navbar-brand").click(function() {
        alert("Welcome to Forest Nature Website!");
    });

});
