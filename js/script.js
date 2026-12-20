// One JavaScript file for all pages.
// The HTML calls these functions with onclick and onsubmit.

// ----- 1. Mobile menu -----
function toggleMenu() {
  const menu = document.getElementById("menu");

  if (menu.className === "open") {
    menu.className = "";       // close
  } else {
    menu.className = "open";   // open
  }
}

// ----- 2. Video popup -----
function openVideo(id, title, shape) {
  document.getElementById("video-title").innerHTML = title;
  document.getElementById("video-frame").className = shape;   // "tall" or "wide"
  document.getElementById("video-frame").src = "https://drive.google.com/file/d/" + id + "/preview";
  document.getElementById("video-link").href = "https://drive.google.com/file/d/" + id + "/view";
  document.getElementById("video-popup").style.display = "flex";
}

function closeVideo() {
  document.getElementById("video-popup").style.display = "none";
  document.getElementById("video-frame").src = "about:blank";   // stops the video
}

// ----- 3. Picture popup -----
function openImage(path, title) {
  document.getElementById("big-image").src = path;
  document.getElementById("image-title").innerHTML = title;
  document.getElementById("image-popup").style.display = "flex";
}

function closeImage() {
  document.getElementById("image-popup").style.display = "none";
}

// ----- 4. Project filters -----
function filterProjects(type) {
  const projects = document.getElementsByClassName("project");
  let shown = 0;

  for (let i = 0; i < projects.length; i++) {
    if (type === "all" || projects[i].className.includes(type)) {
      projects[i].style.display = "block";
      shown = shown + 1;
    } else {
      projects[i].style.display = "none";
    }
  }

  // show a message when nothing matches
  if (shown === 0) {
    document.getElementById("no-results").style.display = "block";
  } else {
    document.getElementById("no-results").style.display = "none";
  }
}

// ----- 5. Contact form -----
function sendMessage() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;
  let isValid = true;

  // clear old messages
  document.getElementById("name-error").innerHTML = "";
  document.getElementById("email-error").innerHTML = "";
  document.getElementById("subject-error").innerHTML = "";
  document.getElementById("message-error").innerHTML = "";
  document.getElementById("form-result").innerHTML = "";

  if (name === "") {
    document.getElementById("name-error").innerHTML = "Please enter your name.";
    isValid = false;
  }
  if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("email-error").innerHTML = "Please enter a valid email.";
    isValid = false;
  }
  if (subject === "") {
    document.getElementById("subject-error").innerHTML = "Please enter a subject.";
    isValid = false;
  }
  if (message === "") {
    document.getElementById("message-error").innerHTML = "Please write a message.";
    isValid = false;
  }

  if (isValid) {
    document.getElementById("form-result").innerHTML =
      "Your details look correct. This is a demo form, so nothing was sent. Please use the email link above.";
  }

  return false;   // stops the page from reloading
}
