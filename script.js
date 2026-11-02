
emailjs.init({
    publicKey: "9qPXKwSa7Hq0P_D1e"
});

// Scroll Reveal Initialization
const srtop = ScrollReveal({
    origin: 'top',
    distance: '80px',
    duration: 1000,
    reset: true
});


$(document).ready(function () {

    // Mobile Menu
    $('#menu').click(function () {
        $(this).toggleClass('fa-times');
        $('.navbar').toggleClass('nav-toggle');
    });


    // Scroll and Navigation
    $(window).on('scroll load', function () {

        $('#menu').removeClass('fa-times');
        $('.navbar').removeClass('nav-toggle');

        if (window.scrollY > 60) {
            document.querySelector('#scroll-top').classList.add('active');
        } else {
            document.querySelector('#scroll-top').classList.remove('active');
        }

        // Scroll Spy
        $('section').each(function () {

            let height = $(this).height();
            let offset = $(this).offset().top - 200;
            let top = $(window).scrollTop();
            let id = $(this).attr('id');

            if (top > offset && top < offset + height) {
                $('.navbar ul li a').removeClass('active');
                $('.navbar').find(`[href="#${id}"]`).addClass('active');
            }

        });
    });


    // Smooth Scrolling
    $('a[href*="#"]').on('click', function (e) {

        const target = $(this).attr('href');

        if (target && target.startsWith('#') && $(target).length) {

            e.preventDefault();

            $('html, body').animate({
                scrollTop: $(target).offset().top
            }, 500, 'linear');

        }
    });


    // EmailJS Contact Form
    $("#contact-form").submit(function (event) {

        event.preventDefault();

        const submitButton = $(this).find('button[type="submit"]');

        submitButton.prop('disabled', true);

        emailjs.sendForm(
            'service_ypd4hcm',
            'template_8kpjesc',
            this
        )
        .then(function (response) {

            console.log('SUCCESS!', response.status, response.text);

            alert("Message Sent Successfully!");

            document.getElementById("contact-form").reset();

        })
        .catch(function (error) {

            console.log('FAILED...', error);

            alert("Message Sending Failed! Please Try Again.");

        })
        .finally(function () {

            submitButton.prop('disabled', false);

        });

    });

});


// Browser Tab Title and Favicon
document.addEventListener('visibilitychange', function () {

    if (document.visibilityState === "visible") {

        document.title = "Portfolio | Jatin Chauhan";

        $("#favicon").attr("href", "assets/images/favicon.png");

    } else {

        document.title = "Jatin || Portfolio";

        $("#favicon").attr("href", "assets/images/favhand.png");

    }

});


// Typed JS Effect
var typed = new Typed(".typing-text", {

    strings: [
        "Frontend Development",
        "Backend Development",
        "Web Development"
    ],

    loop: true,
    typeSpeed: 50,
    backSpeed: 25,
    backDelay: 500,

});


// Fetch Skills and Projects Data
async function fetchData(type = "skills") {

    let response;

    if (type === "skills") {

        response = await fetch("skills.json");

    } else {

        response = await fetch("./projects/projects.json");

    }

    if (!response.ok) {
        throw new Error(`Failed to load ${type} data`);
    }

    const data = await response.json();

    return data;

}


// Display Skills
function showSkills(skills) {

    let skillsContainer = document.getElementById("skillsContainer");

    let skillHTML = "";

    skills.forEach(skill => {

        skillHTML += `
            <div class="bar">
                <div class="info">
                    <img src="${skill.icon}" alt="${skill.name}" />
                    <span>${skill.name}</span>
                </div>
            </div>`;

    });

    skillsContainer.innerHTML = skillHTML;

}


// Display Projects
function showProjects(projects) {

    let projectsContainer = document.querySelector("#work .box-container");

    let projectHTML = "";

    projects.slice(0, 10)
        .filter(project => project.category !== "android")
        .forEach(project => {

            projectHTML += `
                <div class="box tilt">

                    <img draggable="false"
                         src="${project.image}"
                         alt="${project.name}" />

                    <div class="content">

                        <div class="tag">
                            <h3>${project.name}</h3>
                        </div>

                        <div class="desc">

                            <p>${project.desc}</p>

                            <div class="btns">

                                <a href="${project.links.view}"
                                   class="btn"
                                   target="_blank"
                                   rel="noopener noreferrer">

                                    <i class="fas fa-eye"></i> View

                                </a>

                                <a href="${project.links.code}"
                                   class="btn"
                                   target="_blank"
                                   rel="noopener noreferrer">

                                    Code <i class="fas fa-code"></i>

                                </a>

                            </div>

                        </div>

                    </div>

                </div>`;

        });

    projectsContainer.innerHTML = projectHTML;


    // Tilt Effect
    VanillaTilt.init(document.querySelectorAll(".tilt"), {
        max: 15,
    });


    // Project Scroll Reveal
    srtop.reveal('.work .box', {
        interval: 200
    });

}


// Load Skills
fetchData()
    .then(data => {
        showSkills(data);
    })
    .catch(error => {
        console.error("Skills Error:", error);
    });


// Load Projects
fetchData("projects")
    .then(data => {
        showProjects(data);
    })
    .catch(error => {
        console.error("Projects Error:", error);
    });


// Disable Developer Mode (kept commented)
document.onkeydown = function (e) {

    // if (e.keyCode == 123) return false;
    // if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
    // if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) return false;
    // if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
    // if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;

};


// ===============================
// SCROLL REVEAL ANIMATIONS
// ===============================


// HOME
srtop.reveal('.home .content h3', { delay: 200 });
srtop.reveal('.home .content p', { delay: 200 });
srtop.reveal('.home .content .btn', { delay: 200 });

srtop.reveal('.home .image', { delay: 400 });
srtop.reveal('.home .linkedin', { interval: 600 });
srtop.reveal('.home .github', { interval: 800 });
srtop.reveal('.home .twitter', { interval: 1000 });
srtop.reveal('.home .telegram', { interval: 600 });
srtop.reveal('.home .instagram', { interval: 600 });
srtop.reveal('.home .dev', { interval: 600 });


// ABOUT
srtop.reveal('.about .content h3', { delay: 200 });
srtop.reveal('.about .content .tag', { delay: 200 });
srtop.reveal('.about .content p', { delay: 200 });
srtop.reveal('.about .content .box-container', { delay: 200 });
srtop.reveal('.about .content .resumebtn', { delay: 200 });


// SKILLS
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.skills .container .bar', { delay: 400 });


// EDUCATION
srtop.reveal('.education .box', { interval: 200 });


// PROJECTS
srtop.reveal('.work .box', { interval: 200 });


// ACHIEVEMENTS
srtop.reveal('.experience .timeline', { delay: 400 });
srtop.reveal('.experience .timeline .container', { interval: 400 });


// CONTACT
srtop.reveal('.contact .container', { delay: 400 });
srtop.reveal('.contact .container .form-group', { delay: 400 });

//view all updation
// ===============================
// VIEW ALL ACHIEVEMENTS
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    const viewAllBtn = document.getElementById("viewAllBtn");
    const extraItems = document.querySelectorAll(".experience .container.extra");

    if (viewAllBtn && extraItems.length > 0) {

        viewAllBtn.addEventListener("click", function () {

            extraItems.forEach(item => {
                item.classList.toggle("show");
            });

            const isExpanded = extraItems[0].classList.contains("show");

            viewAllBtn.querySelector("span").textContent =
                isExpanded ? "View Less" : "View All";

        });

    }

});