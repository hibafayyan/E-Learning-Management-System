
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Sidebar Links aur Main Sections ko select kar rahe hain
    const navLinks = document.querySelectorAll(".sidebar .nav-link");
    const pageSections = document.querySelectorAll(".page-section");

    // 2. Har link par click event laga rahe hain
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // Active Class Change (Purple Highlight badalne ke liye)
            navLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");

            // Target Section ki ID read karna (e.g. "courses-section")
            const targetSectionId = link.getAttribute("data-target");

            // Sahi Section Show karna aur baaki Hide karna
            pageSections.forEach((section) => {
                if (section.id === targetSectionId) {
                    section.classList.remove("d-none");
                } else {
                    section.classList.add("d-none");
                }
            });

            // Mobile Screen par Click hone ke baad Sidebar auto-close karna
            const mobileSidebar = document.getElementById("mobileSidebar");
            if (mobileSidebar && window.innerWidth < 768) {
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(mobileSidebar);
                if (bsOffcanvas) {
                    bsOffcanvas.hide();
                }
            }
        });
    });

});

// =========================
// Enrollment Chart
// =========================


const enrollmentCtx = document.getElementById("enrollmentChart");


new Chart(enrollmentCtx, {

    type: "line",

    data: {

        labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun"
        ],


        datasets: [

            {

                label: "Students",

                data: [
                    300,
                    450,
                    600,
                    520,
                    800,
                    950
                ],


                borderWidth:3,

                tension:0.4,

                fill:true,

            }

        ]

    },


    options: {

        responsive:true,

        plugins: {

            legend:{
                display:false
            }

        }

    }

});






// =========================
// Course Category Chart
// =========================


const categoryCtx = document.getElementById("categoryChart");


new Chart(categoryCtx, {

    type:"doughnut",


    data:{

        labels:[

            "Web Development",
            "Design",
            "Marketing",
            "AI"

        ],


        datasets:[

            {

                data:[
                    40,
                    25,
                    20,
                    15
                ],


                borderWidth:0

            }

        ]

    },


    options:{

        responsive:true,

        plugins:{

            legend:{

                position:"bottom"

            }

        }

    }

});