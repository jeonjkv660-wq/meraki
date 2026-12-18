"use strict";

/* ===== 1. HOME PAGE: show / hide the perfume notes ===== */
const noteButtons = document.getElementsByClassName("notes-btn");
const notes = document.getElementsByClassName("notes");

for (let i = 0; i < noteButtons.length; i++) {
  noteButtons[i].addEventListener("click", function () {
    if (notes[i].style.display === "block") {
      notes[i].style.display = "none";
      noteButtons[i].innerHTML = "Show notes";
    } else {
      notes[i].style.display = "block";
      noteButtons[i].innerHTML = "Hide notes";
    }
  });
}

/* ===== 2. CONTACT PAGE: check that no field is empty ===== */
const sendButton = document.getElementById("send-btn");
const formMessage = document.getElementById("form-message");
const fields = document.getElementsByClassName("field");

if (sendButton !== null) {
  sendButton.addEventListener("click", function () {
    let emptyCount = 0;

    for (let i = 0; i < fields.length; i++) {
      if (fields[i].value === "") {
        fields[i].style.borderColor = "#a40000";
        emptyCount++;
      } else {
        fields[i].style.borderColor = "#1b5e20";
      }
    }

    if (emptyCount > 0) {
      formMessage.innerHTML = "Please fill in all fields. Empty fields: " + emptyCount;
      formMessage.style.color = "#a40000";
    } else {
      formMessage.innerHTML = "Thank you! Your message is ready.";
      formMessage.style.color = "#1b5e20";
    }
  });
}