var projects = [
  { title: "Project 1", desc: "Description for project 1." },
  { title: "Project 2", desc: "Description for project 2." },
  { title: "Project 3", desc: "Description for project 3." },
  { title: "Project 4", desc: "Description for project 4." },
  { title: "Project 5", desc: "Description for project 5." }
];

function showDetail(index) {
  document.getElementById("detail-title").textContent = projects[index].title;
  document.getElementById("detail-desc").textContent = projects[index].desc;
  document.getElementById("main-view").style.display = "none";
  document.getElementById("detail-view").style.display = "flex";
}

function hideDetail() {
  document.getElementById("main-view").style.display = "flex";
  document.getElementById("detail-view").style.display = "none";
}

function selectLetter(index) {
  document.getElementById("skills-title").style.transform = "rotate(90deg) translateY(550px)";
  document.getElementById("skills-text").style.visibility = "hidden";
  document.getElementById("vertical-line").style.display = "block";
  document.getElementById("skills-content").style.display = "block";

  for (var i = 0; i < 6; i++) {
    document.getElementById("content-" + i).style.display = "none";
  }
  document.getElementById("content-" + index).style.display = "block";
}

function checkSections() {
  var sections = document.querySelectorAll(".home-section");

  for (var i = 0; i < sections.length; i++) {
    var top = sections[i].getBoundingClientRect().top;

    if (top < window.innerHeight * 0.85) {
      sections[i].classList.add("visible");
    } else {
      sections[i].classList.remove("visible");
    }
  }
}

window.addEventListener("scroll", checkSections);
window.addEventListener("load", checkSections);