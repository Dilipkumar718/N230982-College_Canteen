/* =====================================
   OKKASARI THINTE CANTEEN
   MAIN JAVASCRIPT
===================================== */


/* =====================================
   1. WELCOME POPUP
===================================== */

const welcomePopup = document.getElementById("welcomePopup");

const closeButton = document.getElementById("closePopup");

const enterButton = document.getElementById("enterButton");


function closePopup() {

    welcomePopup.style.display = "none";

}


// Close popup using Enter button

enterButton.addEventListener("click", closePopup);


// Close popup using X button

closeButton.addEventListener("click", closePopup);


// Close popup using Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closePopup();

    }

});


/* =====================================
   2. TYPEWRITER.JS
===================================== */

const typing = document.getElementById("typing");

if (window.Typewriter && typing) {

    const writer = new Typewriter(typing, {

        loop: true,
        delay: 60,
        deleteSpeed: 30

    });

    writer

        .typeString("Welcome to our Canteen! 🍔")
        .pauseFor(1500)
        .deleteAll()

        .typeString("Aakali tho vachava? 😋")
        .pauseFor(1500)
        .deleteAll()

        .typeString("Taste chusi shock avuthav! 🔥")
        .pauseFor(1500)
        .deleteAll()

        .typeString("Order Your Favourite Food!")
        .pauseFor(1500)
        .deleteAll()

        .start();

}


/* =====================================
   3. PARTICLES.JS
===================================== */

if (window.particlesJS) {

    particlesJS("particles-js", {

        particles: {

            number: {

                value: 60,

                density: {
                    enable: true,
                    value_area: 800
                }

            },

            color: {
                value: "#ffbd42"
            },

            shape: {
                type: "circle"
            },

            opacity: {

                value: 0.6,
                random: true

            },

            size: {

                value: 4,
                random: true

            },

            line_linked: {

                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.3,
                width: 1

            },

            move: {

                enable: true,
                speed: 3,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"

            }

        },


        interactivity: {

            detect_on: "canvas",

            events: {

                onhover: {

                    enable: true,
                    mode: "grab"

                },

                onclick: {

                    enable: true,
                    mode: "push"

                },

                resize: true

            },


            modes: {

                grab: {

                    distance: 140,

                    line_linked: {
                        opacity: 0.8
                    }

                },

                push: {
                    particles_nb: 4
                }

            }

        },


        retina_detect: true

    });

}


/* =====================================
   4. VANILLA TILT.JS
===================================== */

if (window.VanillaTilt) {

    VanillaTilt.init(

        document.querySelectorAll(".food-card"),

        {

            max: 15,
            speed: 400,
            glare: true,
            "max-glare": 0.3

        }

    );

}


/* =====================================
   5. SHOPPING CART
===================================== */

// Empty cart initially

let cart = [];


// Add food to cart

function addToCart(name, price) {

    // Check whether food already exists

    const existingItem = cart.find(function (item) {

        return item.name === name;

    });


    if (existingItem) {

        // Increase quantity if already present

        existingItem.quantity++;

    } else {

        // Otherwise add new food

        cart.push({

            name: name,
            price: price,
            quantity: 1

        });

    }


    // Refresh cart

    updateCart();

}


/* =====================================
   6. DISPLAY CART
===================================== */

function updateCart() {

    const cartBody = document.getElementById("cartBody");

    const subtotalElement = document.getElementById("subtotal");

    const gstElement = document.getElementById("gst");

    const discountElement = document.getElementById("discount");

    const finalTotalElement = document.getElementById("finalTotal");


    // Clear old cart rows

    cartBody.innerHTML = "";


    // Calculate subtotal

    let subtotal = 0;


    if (cart.length === 0) {

        cartBody.innerHTML = `

            <tr>

                <td colspan="5" class="empty-cart">

                    Your cart is empty.

                </td>

            </tr>

        `;

    } else {


        cart.forEach(function (item, index) {

            const itemTotal = item.price * item.quantity;

            subtotal += itemTotal;


            // Create table row

            const row = document.createElement("tr");


            row.innerHTML = `

                <td>${item.name}</td>

                <td>₹${item.price.toFixed(2)}</td>

                <td>

                    <button
                        class="quantity-btn"
                        data-action="decrease"
                        data-index="${index}">

                        -

                    </button>


                    ${item.quantity}


                    <button
                        class="quantity-btn"
                        data-action="increase"
                        data-index="${index}">

                        +

                    </button>

                </td>


                <td>₹${itemTotal.toFixed(2)}</td>


                <td>

                    <button
                        class="remove-btn"
                        data-index="${index}">

                        Remove

                    </button>

                </td>

            `;


            cartBody.appendChild(row);

        });

    }


    // GST calculation

    const gst = subtotal * 0.05;


    // Discount calculation

    const discount = subtotal * 0.10;


    // Final bill calculation

    const finalTotal = subtotal + gst - discount;


    // Display bill values

    subtotalElement.textContent = subtotal.toFixed(2);

    gstElement.textContent = gst.toFixed(2);

    discountElement.textContent = discount.toFixed(2);

    finalTotalElement.textContent = finalTotal.toFixed(2);

}


/* =====================================
   7. ADD FOOD BUTTONS
===================================== */

const addFoodButtons = document.querySelectorAll(".add-food");


addFoodButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;

        const price = Number(button.dataset.price);


        addToCart(name, price);


        // Small confirmation

        const originalText = button.textContent;

        button.textContent = "Added ✓";


        setTimeout(function () {

            button.textContent = originalText;

        }, 800);

    });

});


/* =====================================
   8. QUANTITY AND REMOVE BUTTONS
===================================== */

const cartBody = document.getElementById("cartBody");


cartBody.addEventListener("click", function (event) {

    const target = event.target;


    // Find item index

    const index = Number(target.dataset.index);


    // Increase quantity

    if (target.dataset.action === "increase") {

        cart[index].quantity++;

        updateCart();

    }


    // Decrease quantity

    else if (target.dataset.action === "decrease") {

        cart[index].quantity--;


        // Remove item if quantity becomes zero

        if (cart[index].quantity <= 0) {

            cart.splice(index, 1);

        }

        updateCart();

    }


    // Remove item completely

    else if (target.classList.contains("remove-btn")) {

        cart.splice(index, 1);

        updateCart();

    }

});


/* =====================================
   9. SEARCH FOOD ITEMS
===================================== */

const searchInput = document.getElementById("searchInput");

const foodCards = document.querySelectorAll(".food-card");

const noResults = document.getElementById("noResults");

let selectedCategory = "all";


function filterFood() {

    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;


    foodCards.forEach(function (card) {

        const foodName = card.dataset.name.toLowerCase();

        const foodCategory = card.dataset.category;


        // Check search and category

        const matchesSearch = foodName.includes(searchText);

        const matchesCategory =

            selectedCategory === "all" ||

            foodCategory === selectedCategory;


        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });


    // Display no results message

    noResults.hidden = visibleCount !== 0;

}


searchInput.addEventListener("input", filterFood);


/* =====================================
   10. FOOD CATEGORY FILTER
===================================== */

const categoryButtons = document.querySelectorAll(".category-btn");


categoryButtons.forEach(function (button) {

    button.addEventListener("click", function () {


        // Remove active class from all buttons

        categoryButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });


        // Add active class to clicked button

        button.classList.add("active");


        // Store selected category

        selectedCategory = button.dataset.category;


        // Filter food items

        filterFood();

    });

});


/* =====================================
   11. PLACE ORDER
===================================== */

const placeOrderBtn = document.getElementById("placeOrderBtn");


placeOrderBtn.addEventListener("click", function () {


    // Check empty cart

    if (cart.length === 0) {

        alert("Orey Boss! First add something to your cart! 😂");

        return;

    }


    // Calculate total

    let subtotal = 0;


    cart.forEach(function (item) {

        subtotal += item.price * item.quantity;

    });


    const gst = subtotal * 0.05;

    const discount = subtotal * 0.10;

    const finalTotal = subtotal + gst - discount;


    // Order confirmation

    const confirmation = confirm(

        "🔥 ORDER CONFIRMATION 🔥\n\n" +

        "Subtotal: ₹" + subtotal.toFixed(2) + "\n" +

        "GST: ₹" + gst.toFixed(2) + "\n" +

        "Discount: ₹" + discount.toFixed(2) + "\n\n" +

        "Final Total: ₹" + finalTotal.toFixed(2) +

        "\n\nConfirm your order?"

    );


    if (confirmation) {

        alert(

            "🎉 ORDER PLACED SUCCESSFULLY! 🎉\n\n" +

            "Thank you for ordering!\n\n" +

            "OKKASARI THINTE...\n" +

            "MALLI THINARU! 😂❤️"

        );


        // Empty cart after successful confirmation

        cart = [];


        // Refresh cart

        updateCart();

    }

});


/* =====================================
   12. INITIAL CART DISPLAY
===================================== */

updateCart();