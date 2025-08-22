/* ========== typing animation ========== */
var typed = new Typed(".typing", {
    strings: ["", "Data Science Enthusiast", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

/* ============ Aside ============ */
const nav = document.querySelector(".nav"),
      navList = nav.querySelectorAll("li"),
      totalNavList = navList.length,
      allSection = document.querySelectorAll(".section"),
      totalSection = allSection.length;

for (let i = 0; i < totalNavList; i++) {
    const a = navList[i].querySelector("a");
    a.addEventListener("click", function () {
       removeBackSection();

        for (let j = 0; j < totalNavList; j++) {
            if (navList[j].querySelector("a").classList.contains("active")) {

                addBackSection(j);
                //allSection[j].classList.add("back-section");
            }
            navList[j].querySelector("a").classList.remove("active");
        }

        this.classList.add("active");
        showSection(this);
        if (window.innerWidth < 1200) {
            asideSectionTogglerBtn();
        }
    });
}

function removeBackSection(){
     for (let i = 0; i < totalSection; i++) {
            allSection[i].classList.remove("back-section");
        }
}

function addBackSection(num){
allSection[num].classList.add("back-section");


}

function showSection(element) {
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active");
    }
    const target = element.getAttribute("href").split("#")[1];
    document.querySelector("#" + target).classList.add("active");
}

function updateNav(element) {
    for (let i = 0; i < totalNavList; i++) {
        navList[i].querySelector("a").classList.remove("active");
        const target = element.getAttribute("href").split("#")[1];
        if (target === navList[i].querySelector("a").getAttribute("href").split("#")[1]) {
            navList[i].querySelector("a").classList.add("active");
        }
    }
}

// ✅ This should be outside the updateNav function
document.querySelector(".hire-me").addEventListener("click", function () {

    const sectionIndex=this.getAttribute("data-section-index");
    //console.log(sectionIndex);
    showSection(this);
    updateNav(this);
    removeBackSection();
    addBackSection(sectionIndex);

});

/* ============ Sidebar Toggler ============ */
const navTogglerBtn = document.querySelector(".nav-toggler"),
      aside = document.querySelector(".aside");

navTogglerBtn.addEventListener("click", () => {
    asideSectionTogglerBtn();
});

function asideSectionTogglerBtn() {
    aside.classList.toggle("open");
    navTogglerBtn.classList.toggle("open");
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.toggle("open");
    }
}


document.addEventListener('DOMContentLoaded', () => {
  const sheetURL = 'https://script.google.com/macros/s/AKfycbyybBavV39Ad-e3GY-7Gtjx6MwSqZNbl9wRfvj2NbPe1Oe6-fl2QVGUqE9x0wf9AJbb/exec';
  const contactForm = document.getElementById('contact-form');
  const sendBtn     = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    sendBtn.disabled = true;

    try {
      await fetch(sheetURL, { method: 'POST',  mode   : 'no-cors',  body: new FormData(contactForm) });
      alert('Thanks! Your message was sent.');
      contactForm.reset();
    } catch (err) {
      console.error(err);
      alert('Sorry, something went wrong.');
    } finally {
      sendBtn.disabled = false;
    }
  });
});

