function postAnnouncement() {
    var message = document.getElementById("messageInput").value.trim();

    // Prevent empty input
    if (message === "") {
        alert("Please enter a message!");
        return;
    }

    // Display message
    document.getElementById("outputBox").innerText = message;

    // Clear input
    document.getElementById("messageInput").value = "";
}