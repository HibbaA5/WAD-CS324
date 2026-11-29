//Part 1: 1. Dynamic Content Rendering 

//landing page feature cards dynamically rendered
document.addEventListener("DOMContentLoaded", function () { 

    const features = [  //array of objs for each feature card with 4 components/properties
        {
            title: "Analyze my Selfies",
            description: "Share a few selfies and MiB studies your skin tone, undertone, and face shape to find the shades and looks that flatter you most.",
            bulletPoints: [
                "Skin tone and undertone insights",
                "Shade suggestions for your face, eyes, cheeks, and lips",
                "3 to 5 look ideas to choose from"
            ],
            link: "pages/html/analyze_page.html"
        },
        {
            title: "Recreate a Look",
            description: "Found a look online that you love? MiB breaks it down into the shades, products, brushes, and techniques needed to make it yours.",
            bulletPoints: [
                "A full breakdown of the look you picked",
                "The right brush and shade for every step",
                "Instructions matched to your skill level"
            ],
            link: "pages/html/recreate_page.html"
        },
        {
            title: "Style my Event/Outfit",
            description: "Tell MiB about your outfit, mood, or occasion and get a face that fits the fit, whether it's a themed party, a business meeting, or a casual hangout.",
            bulletPoints: [
                "Looks planned around your outfits, themes, and colours",
                "Ideas for any event, from casual to formal",
                "Step-by-step execution plans"
            ],
            link: "pages/html/style_page.html"
        },
        {
            title: "Add my Products",
            description: "Build your very own makeup vault in MiB by listing the products you already own, so our AI can work with what you have.",
            bulletPoints: [
                "A personal list of your makeup collection",
                "Looks created from products you already own",
                "Recommendations that fit your kit"
            ],
            link: "pages/html/add_products_page.html"
        },
        {
            title: "Share my Preferences",
            description: "Spill the tea on your makeup choices, from favourite finishes and colours to the level of humidity in your area and the ingredients you avoid, and receive suggestions made for you.",
            bulletPoints: [
                "Your favourite finishes, colours, and styles",
                "Ingredients and products to avoid",
                "Tailored suggestions every single time"
            ],
            link: "/formValidation/032_Mahnoor.html."
        }
    ];

    const featureContainer = document.querySelector(".feature-list"); //selects class feature-list from index.css

    if (featureContainer) {  //checks if featureContainer exists

        features.forEach(function(feature) {  //loops through each item in features array and calls the function for each
            const listItem = document.createElement("li"); //creates li for each feature card
            const article = document.createElement("article"); //creates article element for each feature card
            article.classList.add("feature-detail"); //assigns it to class feature-detail (for styling)
            const heading = document.createElement("h3"); //creates heading element for each feature card
            heading.textContent = feature.title; //assigns text content using current feature's title property
            const paragraph = document.createElement("p"); //creates paragraph element for each feature card
            paragraph.textContent = feature.description; //assigns text content using current feature's description property
            const bulletList = document.createElement("ul"); //creates ul element for each feature card
            feature.bulletPoints.forEach(function(bulletPoint) {  //loops through each item in current feature's points array and calls the function for each
                const bullet = document.createElement("li");
                bullet.textContent = bulletPoint;
                bulletList.appendChild(bullet);
            });
            const link = document.createElement("a"); //creates anchor element for each feature card
            link.href = feature.link;     //assigns destination using current feature's link property
            link.classList.add("feature-link");  //assigns it to class feature-link (for styling)
            link.textContent = "Try it!";  //assigns text content to anchor element
            article.appendChild(heading); //<article><h3></h3></article>
            article.appendChild(paragraph); //<article><h3></h3><p></p></article>
            article.appendChild(bulletList); //<article><h3></h3><p></p><ul></ul></article>
            article.appendChild(link);   //<article><h3></h3><p></p><ul></ul><a></a></article>
            listItem.appendChild(article); //<li><article><h3></h3><p></p><ul></ul><a></a></article></li>
            featureContainer.appendChild(listItem); //<ul class="feature-list"><li><article><h3></h3><p></p><ul></ul><a></a></article></li></ul>

        });

    }

});


//home page option cards dynamically rendered
document.addEventListener("DOMContentLoaded", function () {
const homePageOptions = [  //array of objs for each option card with 4 components/properties
    {
        title: "Analyze my Selfies",
        image: "../../assets/images/analyze selfies img.png",
        alt: "Analyze Selfies",
        link: "analyze_page.html"
    },
    {
        title: "Recreate a Look",
        image: "../../assets/images/recreate look img.jpg",
        alt: "Recreate Look",
        link: "recreate_page.html"
    },
    {
        title: "Style my Event/Outfit",
        image: "../../assets/images/style img.png",
        alt: "Style my Event/Outfit",
        link: "style_page.html"
    },
    {
        title: "Add my Products",
        image: "../../assets/images/add products img.png",
        alt: "Add Products",
        link: "add_products_page.html"
    },
    {
        title: "Share my Preferences",
        image: "../../assets/images/share preferences img.png",
        alt: "Share Preferences",
        link: "../../formValidation/032_Mahnoor.html"
    }
];

const optionContainer = document.querySelector(".option-cards"); //selects class option-cards from index.css
if (optionContainer) {  //checks if optionContainer exists
homePageOptions.forEach(function(option) {  //loops through each item in homePageOptions array and calls the function for each

    const card = document.createElement("article"); //creates article element for each option card
    card.classList.add("option-card");   //assigns it to class option-card (for styling)
    const anchor = document.createElement("a"); //creates anchor element for each option card
    anchor.href = option.link;  //assigns destination using current option's link property
    const image = document.createElement("img"); //creates image element for each option card
    image.src = option.image;  //assigns source using current option's image property
    image.alt = option.alt;   //assigns alt text using current option's alt property
    const heading = document.createElement("h3"); //creates heading element for each option card
    heading.textContent = option.title;  //assigns text content using current option's title property

    anchor.appendChild(image);
    anchor.appendChild(heading);  //<a><img><h3></h3></a>
    card.appendChild(anchor);    //<article><a><img><h3></h3></a></article>
    optionContainer.appendChild(card); //<div class="option-cards"><article><a><img><h3></h3></a></article></div>

});
}
});


//Part 1: 2. Reusable Dynamic Navbar and Footer

document.addEventListener("DOMContentLoaded", function () {  

    //footer
    const footer = document.getElementById("site-footer"); //get the footer

    const logo = document.createElement("a"); //anchor tag for logo
    logo.classList.add("logo"); //assign class logo to anchor tag
    const pageType = document.body.dataset.page;
    if (pageType === "landing") 
    {
        logo.href = "index.html";
    }
    else if (pageType === "app") 
    {
        logo.href = "/assets/images/MiB (1).png";
    }
     
    const logoImage = document.createElement("img"); //create image element for logo
    logoImage.src = "assets/images/MiB (1).png"; //logo image source
    logoImage.alt = "Muse in Beauty Logo";
    logo.appendChild(logoImage);//put image inside anchor tag
    footer.appendChild(logo);//put anchor tag inside footer

    const nav = document.createElement("nav");// nav created
    nav.classList.add("site-nav");

    const ul = document.createElement("ul");// ul created
    const links = [
        { text: "About Us", href: "#ourstory" },
        { text: "FAQs", href: "#" },
        { text: "Privacy Policy", href: "#" }// links and names
    ];
    links.forEach(function (link) 
    { 
        const li = document.createElement("li");// li created
        const a = document.createElement("a"); //anchor tag to be put in li created
        a.textContent = link.text;// text added to a
        a.href = link.href;
        li.appendChild(a);// a inside li
        ul.appendChild(li);// li inside ul

    });
    nav.appendChild(ul);// ul inside nav
    footer.appendChild(nav);// nav inside footer

    const copyright = document.createElement("small");// small element  created
    copyright.textContent = "© 2026 Muse in Beauty. All rights reserved.";// text added to small

    footer.appendChild(copyright);

    // navbar for landing page
    function createLandingNavbar() //fn bcz two types of navbar, have to use if-else
    {
        const header = document.getElementById("site-header");//get the header to put other elements in
        const nav = document.createElement("nav");//nav created
        nav.classList.add("site-nav");//class added to nav
        const logo = document.createElement("a");// a created for logo
        logo.classList.add("logo");
        logo.href = "index.html";// goto landing page when clicked
        const img = document.createElement("img");//img created
        img.src = "assets/images/MiB (1).png";
        img.alt = "Muse in Beauty";
        logo.appendChild(img);//<a><img></a>
        nav.appendChild(logo);//<nav><a><img></a></nav>
        const ul = document.createElement("ul");//ul creatd
        const links = [
            { text: "Our Story", href: "#ourstory" },
            { text: "AI Notice", href: "#ainotice" },
            { text: "Features", href: "#features" }
        ];
        links.forEach(function(link) 
        {
            const li = document.createElement("li");//li created
            const a = document.createElement("a");//a for every li created
            a.textContent = link.text;
            a.href = link.href;
            li.appendChild(a);
            ul.appendChild(li);
        });
        nav.appendChild(ul);
        const btnz = document.createElement("div");
        btnz.classList.add("join-btns");
        const signup = document.createElement("a");
        signup.href = "pages/HTML/mib_home_page.html";
        signup.textContent = "Sign Up";
        const login = document.createElement("a");
        login.href = "pages/HTML/mib_home_page.html";
        login.textContent = "Log In";
        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("btns");
        btnz.appendChild(signup);
        btnz.appendChild(login);
        buttonContainer.appendChild(btnz);
        nav.appendChild(buttonContainer);
        header.appendChild(nav);

    }

    //navbar for other pages, works similarly to landing page navbar
    function createAppNavbar() {
        const header = document.getElementById("site-header");
        const nav = document.createElement("nav");
        nav.classList.add("site-nav");
        const logo = document.createElement("a");
        logo.classList.add("logo");
        logo.href = "index.html";
        const img = document.createElement("img");
        img.src = "assets/images/MiB (1).png";
        img.alt = "Muse in Beauty";
        logo.appendChild(img);
        nav.appendChild(logo);
        const ul = document.createElement("ul");
        const links = [
            { text: "Home", href: "/pages/HTML/mib_home_page.html" },
            { text: "Analyze", href: "/pages/HTML/analyze_page.html" },
            { text: "Recreate", href: "#" },
            { text: "Style", href: "#" },
            { text: "Add Products", href: "#" },
            { text: "Share Preferences", href: "/formValidation/032_Mahnoor.html" }
        ];
        links.forEach(function(link) 
        {
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.textContent = link.text;
            a.href = link.href;
            li.appendChild(a);
            ul.appendChild(li);
        });
        nav.appendChild(ul);
        header.appendChild(nav);
    }
    //const pageType = document.body.dataset.page;
    if (pageType === "landing") 
    {
        createLandingNavbar();
    }
    else if (pageType === "app") 
    {
        createAppNavbar();
    }


});

//hamburger menu
document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("nav-toggle");  //get the hamburger menu button
    const navMenu = document.getElementById("nav-menu");   //get nav list
    if (menuButton && navMenu) {  //if both elems exist,
        menuButton.addEventListener("click", function () { //add event listener to menu buttonwh so when user clicks, runs
            navMenu.classList.toggle("active");  //toggles class active on nav list so it shows/hides when user clicks hamburger
            if (navMenu.classList.contains("active")) { //if nav list has class active, change hamburger to X (close) and set aria-expanded to true
                menuButton.textContent = "×";
                menuButton.setAttribute("aria-expanded", "true");
            }
            else { //if nav list doesn't have class active, change X (close) to hamburger and set aria-expanded to false
                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            }

        });

    }

});



//Part 1: 3. Image Lazy Loading

document.addEventListener("DOMContentLoaded", function () {

    function lazyLoad() {
        const images = document.querySelectorAll("img.lazy"); //selects all images with class lazy
        for (let img of images) {   //loops through each image with class lazy
            if (img.offsetTop < (window.innerHeight + window.pageYOffset)) {  //if current image's vertical position < browser's viewport height + current vertical scroll position
                img.src = img.dataset.src;  //retrieve img path and assign to current img's src attribute
                img.classList.remove("lazy");  //removes class from current img so it won't be lazy loaded again
            }
        }
    }
    window.addEventListener("scroll", lazyLoad);  //runs lazyLoad function when user scrolls
    window.addEventListener("resize", lazyLoad); //or when user resizes the window
    window.addEventListener("orientationchange", lazyLoad); //or when user switches b/w portrait and landscape mode
    lazyLoad(); //calls function for images already in viewport when page loads

});




    