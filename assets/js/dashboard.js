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