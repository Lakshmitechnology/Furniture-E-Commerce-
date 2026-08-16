// ======================================
// MOBILE MENU
// ======================================

var menuBtn = document.getElementById("menuBtn");
var mobileMenu = document.getElementById("mobileMenu2");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", function () {

        mobileMenu.classList.toggle("hidden");

    });

}



// ======================================
// HERO BACKGROUND SLIDER
// ======================================

var slides = document.querySelectorAll(".hero-slide");

var dots = document.querySelectorAll(".slider-dot");

var nextBtn = document.getElementById("nextBtn");

var prevBtn = document.getElementById("prevBtn");

var currentSlide = 0;


// Show slide
function showSlide(index) {

    // Remove active slide

    slides.forEach(function(slide) {

        slide.classList.remove("opacity-100");

        slide.classList.add("opacity-0");

    });


    // Reset dots

    dots.forEach(function(dot) {

        dot.classList.remove("bg-white");

        dot.classList.add("bg-white/50");

    });


    // Show current slide

    slides[index].classList.remove("opacity-0");

    slides[index].classList.add("opacity-100");


    // Active dot

    dots[index].classList.remove("bg-white/50");

    dots[index].classList.add("bg-white");

}


// Next slide

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}


// Previous slide

function previousSlide() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide = slides.length - 1;

    }

    showSlide(currentSlide);

}


// Next button

if (nextBtn) {

    nextBtn.addEventListener(
        "click",
        nextSlide
    );

}


// Previous button

if (prevBtn) {

    prevBtn.addEventListener(
        "click",
        previousSlide
    );

}


// Dots

dots.forEach(function(dot, index) {

    dot.addEventListener("click", function() {

        currentSlide = index;

        showSlide(currentSlide);

    });

});


// Automatic slide

setInterval(function() {

    nextSlide();

}, 5000);


// ======================================
// FURNITURE PRODUCTS
// ======================================

var products = [

    {
        name: "Cloud Comfort Sofa",
        category: "Sofa",
        price: 24999,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Modern Three Seater Sofa",
        category: "Sofa",
        price: 31999,
        image: "https://images.unsplash.com/photo-1550226891-ef816aed4a98?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Accent Lounge Chair",
        category: "Chair",
        price: 8499,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Oak Dining Chair",
        category: "Chair",
        price: 5499,
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Oak Coffee Table",
        category: "Table",
        price: 12999,
        image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Minimal Study Table",
        category: "Table",
        price: 9999,
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Modern King Bed",
        category: "Bed",
        price: 28999,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Wooden Platform Bed",
        category: "Bed",
        price: 22999,
        image: "https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Classic Storage Cabinet",
        category: "Cabinet",
        price: 15999,
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Wooden Side Cabinet",
        category: "Cabinet",
        price: 7999,
        image: "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=800&q=80"
    }

];


// ======================================
// COLLECTION PAGE
// ======================================

var productContainer =
    document.getElementById("productContainer");

var searchInput =
    document.getElementById("searchInput");

var filterButtons =
    document.getElementById("filterButtons");

var resultCount =
    document.getElementById("resultCount");

var noResult =
    document.getElementById("noResult");


var selectedCategory = "All";


// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    if (!productContainer) {
        return;
    }


    var searchValue =
        searchInput.value.toLowerCase();


    var filteredProducts =
        products.filter(function (product) {


            // Search condition

            var searchMatch =
                product.name
                    .toLowerCase()
                    .includes(searchValue);


            // Category condition

            var categoryMatch =
                selectedCategory === "All" ||
                product.category === selectedCategory;


            return searchMatch && categoryMatch;

        });


    // Clear previous products

    productContainer.innerHTML = "";


    // Display filtered products

    filteredProducts.forEach(function (product) {

        productContainer.innerHTML += `

            <div class="bg-white shadow-sm rounded-lg overflow-hidden">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="w-full h-72 object-cover"
                >

                <div class="p-5">

                    <p class="text-sm text-amber-700 font-semibold">
                        ${product.category}
                    </p>

                    <h3 class="text-xl font-bold mt-1">
                        ${product.name}
                    </h3>

                    <p class="text-amber-700 font-bold mt-3">
                        ₹${product.price.toLocaleString("en-IN")}
                    </p>

                </div>

            </div>

        `;

    });


    // Product count

    resultCount.textContent =
        "Showing " +
        filteredProducts.length +
        " of " +
        products.length +
        " products";


    // No result message

    if (filteredProducts.length === 0) {

        noResult.classList.remove("hidden");

    } else {

        noResult.classList.add("hidden");

    }

}


// ======================================
// SEARCH
// ======================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            displayProducts();

        }
    );

}


// ======================================
// FILTER
// ======================================

if (filterButtons) {

    filterButtons.addEventListener(
        "click",
        function (event) {


            if (
                !event.target.classList
                    .contains("filter-btn")
            ) {
                return;
            }


            // Get category

            selectedCategory =
                event.target.dataset.category;


            // Remove active style

            var buttons =
                document.querySelectorAll(
                    ".filter-btn"
                );


            buttons.forEach(
                function (button) {

                    button.classList.remove(
                        "bg-amber-700",
                        "text-white"
                    );

                    button.classList.add(
                        "bg-white"
                    );

                }
            );


            // Add active style

            event.target.classList.remove(
                "bg-white"
            );

            event.target.classList.add(
                "bg-amber-700",
                "text-white"
            );


            // Display products

            displayProducts();

        }
    );

}


// ======================================
// CATEGORY FROM HOME PAGE
// ======================================

var urlParams =
    new URLSearchParams(
        window.location.search
    );


var categoryFromURL =
    urlParams.get("category");


if (categoryFromURL && filterButtons) {

    selectedCategory =
        categoryFromURL;


    var buttons =
        document.querySelectorAll(
            ".filter-btn"
        );


    buttons.forEach(
        function (button) {

            if (
                button.dataset.category ===
                categoryFromURL
            ) {

                button.classList.remove(
                    "bg-white"
                );

                button.classList.add(
                    "bg-amber-700",
                    "text-white"
                );

            } else {

                button.classList.remove(
                    "bg-amber-700",
                    "text-white"
                );

                button.classList.add(
                    "bg-white"
                );

            }

        }
    );

}


// ======================================
// CONTACT FORM
// ======================================

var contactForm =
    document.getElementById("contactForm");

var formMessage =
    document.getElementById("formMessage");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            formMessage.textContent =
                "Thank you! Your message has been submitted successfully.";


            contactForm.reset();

        }
    );

}


// ======================================
// INITIAL DISPLAY
// ======================================

displayProducts();