//Part 2: 1. Data Filtering 

document.addEventListener("DOMContentLoaded", function () {

    const categoryFilter = document.getElementById("category-filter"); //get dropdown 
    const productCards = []; //empty array to hold product cards
    document.querySelectorAll(".product-card").forEach(card => {
        productCards.push(card);
    });  //select all product cards and push them into the array
    //get product count and no products message elems
    const wishlistCount = document.getElementById("wishlist-count");
    const noProductsMessage = document.getElementById("no-products");

    function filterProducts() {  //filter func
        const selectedCategory = categoryFilter.value; //get selected category from option value
        const filteredProducts = productCards.filter(card => { 

            const productCategory = card.querySelector( //get category of current card
                ".product-category"
            ).textContent.trim();  //retrieve text content of category span and remove spaces from both ends of the string

            return selectedCategory === "all" ||  
                   productCategory === selectedCategory;  //includes card if selected category matches or all is chosen
        });

        productCards.forEach(card => {  //hide all product cards initially
            card.hidden = true;
        }); 


        filteredProducts.forEach(card => {  //matched cards are displayed
            card.hidden = false;
        });


        wishlistCount.textContent =    //update product count
            filteredProducts.length + " products found";

        if (filteredProducts.length === 0) {  //display fallback msg if no products match filter
            noProductsMessage.hidden = false;
        }
        else {
            noProductsMessage.hidden = true;
        }

    }

    categoryFilter.addEventListener("change", filterProducts); 
    //change event listener to call filter func when dropdown value changes

});

