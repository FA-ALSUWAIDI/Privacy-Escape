
/* =====================================
   PRIVACY ESCAPE - HOMEPAGE
===================================== */

// START GAME - SHOW LEVEL 1 WELCOME

document.getElementById("startBtn")
    .addEventListener("click", function() {

        document.getElementById("playerName").value = sessionStorage.getItem("playerNickname") || "";
        for (const id of ["playerAge", "playerEducation", "playerField"]) document.getElementById(id).value = sessionStorage.getItem(id) || "";
        document.getElementById("playerDialog").showModal();

    });


// BEGIN LEVEL 1

function beginLevel1() {

    sessionStorage.setItem("privacyScore", 100);

    window.location.href = "rooms/room1.html";

}


// CLOSE LEVEL 1 WELCOME

function closeLevel1Welcome() {

    document.getElementById("level1Welcome")
        .style.display = "none";

}


// HOW TO PLAY

document.getElementById("howBtn")
    .addEventListener("click", function() {

        document.getElementById("howToPlayModal")
            .style.display = "flex";

    });


// CLOSE HOW TO PLAY

function closeHowToPlay() {

    document.getElementById("howToPlayModal")
        .style.display = "none";

}


// OUR TEAM


document.getElementById("teamBtn")
    .addEventListener("click", function() {
        document.getElementById("teamModal")
            .style.display = "flex";
    });

// CLOSE OUR TEAM POPUP

function closeTeamModal() {
    document.getElementById("teamModal")
        .style.display = "none";
}



// STEP 1: Close dialogs with Escape or by clicking outside the popup.
const privacyDialogs = ["howToPlayModal", "level1Welcome", "teamModal"];
document.addEventListener("keydown", function(event) {
    if (event.key !== "Escape") return;
    privacyDialogs.forEach(function(id) {
        document.getElementById(id).style.display = "none";
    });
});
privacyDialogs.forEach(function(id) {
    const overlay = document.getElementById(id);
    overlay.addEventListener("click", function(event) {
        if (event.target === overlay) overlay.style.display = "none";
    });
});

document.getElementById('cancelPlayer').onclick = () => document.getElementById('playerDialog').close();
document.getElementById('playerForm').onsubmit = e => {
 e.preventDefault();
 sessionStorage.setItem('playerNickname', document.getElementById('playerName').value.trim());
 for (const id of ['playerAge','playerEducation','playerField']) sessionStorage.setItem(id, document.getElementById(id).value);
 window.location.href = 'rooms.html';
};
