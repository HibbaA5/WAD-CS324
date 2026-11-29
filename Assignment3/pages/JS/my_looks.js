//Part 2: 2. Data Sorting

document.addEventListener("DOMContentLoaded", function () {

    const sortLooks = document.getElementById("sort-looks"); //get dropdown elem
    const lookCards = [];  //empty array to hold look cards
    const originalOrder = []; //empty array to hold original order of look cards
    document.querySelectorAll(".look-card").forEach(card => { //loop through all look cards and push to arrays
        lookCards.push(card);
        originalOrder.push(card);
    });

    function sortLooksList() {  //sorting function
        const selectedSort = sortLooks.value; //get the selected sorting option

        if (selectedSort === "newest") { //if opt == newest, sort by date desc

            lookCards.sort(function (a, b) { //uses sort method on data-date attribute
                return new Date(b.getAttribute("data-date")) -
                       new Date(a.getAttribute("data-date"));
            });

        }

        else if (selectedSort === "oldest") { //if opt == oldest, sort by date asc

            lookCards.sort(function (a, b) {  //uses sort method on data-date attribute
                return new Date(a.getAttribute("data-date")) -
                       new Date(b.getAttribute("data-date"));
            });

        }

        else if (selectedSort === "shortest") { //if opt == shortest, sort by time asc

            lookCards.sort(function (a, b) {  //uses sort method on data-time attribute
                return Number(a.getAttribute("data-time")) -
                       Number(b.getAttribute("data-time"));
            });

        }

        else if (selectedSort === "longest") { //if opt == longest, sort by time desc

            lookCards.sort(function (a, b) {   //uses sort method on data-time attribute
                return Number(b.getAttribute("data-time")) -
                       Number(a.getAttribute("data-time"));
            });

        }

        else if (selectedSort === "beginner") {  //if opt == beginner, sort by level asc

            lookCards.sort(function (a, b) { //uses sort method on data-level attribute
                return Number(a.getAttribute("data-level")) -
                       Number(b.getAttribute("data-level"));
            });

        }

        else if (selectedSort === "advanced") { //if opt == advanced, sort by level desc

            lookCards.sort(function (a, b) {  //uses sort method on data-level attribute
                return Number(b.getAttribute("data-level")) -
                       Number(a.getAttribute("data-level"));
            });

        }

        else {
            //restore original order 
            originalOrder.forEach(card => {
                document.querySelector(".looks-container").appendChild(card);
            });

            return;
        }


        //display the cards in their new sorted order
        lookCards.forEach(card => {
            document.querySelector(".looks-container").appendChild(card);
        });

    }


    //run the sorting function when the dropdown changes
    sortLooks.addEventListener("change", sortLooksList);

});
