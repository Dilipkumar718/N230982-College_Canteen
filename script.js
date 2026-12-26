// ==========================================
// GLOBAL VARIABLES
// ==========================================

const canteenName = "Campus Canteen";
const gstRate = 5;

let cartItems = {};
let totalOrders = 0;


// ==========================================
// MODULE 1: VARIABLES AND SCOPE
// ==========================================

// var, let and const demonstration

function showVariables() {

    var foodItem = "Chicken Biryani";
    let price = 150;
    const quantity = 2;

    varOutput(
        "var foodItem = " + foodItem +
        "\nlet price = " + price +
        "\nconst quantity = " + quantity
    );

    console.log(foodItem, price, quantity);
}

function varOutput(message) {
    document.getElementById("variableOutput").textContent = message;
}


// Global scope
function displayCanteen() {
    console.log("Global variable:", canteenName);
}


// Function scope
function calculateTemporaryBill() {

    let total = 500;

    console.log("Function scope:", total);
}


// Block scope
function demonstrateBlockScope() {

    if (true) {

        let discount = 50;
        const gst = 5;

        console.log("Block discount:", discount);
        console.log("Block GST:", gst);
    }
}


// Lexical scope
function cartScope() {

    let total = 500;

    function displayTotal() {
        console.log("Lexical scope total:", total);
    }

    displayTotal();
}


// Scope button
document.getElementById("scopeBtn").addEventListener("click", function() {

    displayCanteen();
    calculateTemporaryBill();
    demonstrateBlockScope();
    cartScope();

    document.getElementById("variableOutput").textContent =
        "Global Scope: " + canteenName +
        "\nFunction Scope: 500" +
        "\nBlock Scope: Discount = 50, GST = 5" +
        "\nLexical Scope: Inner function accesses total = 500";

});


// ==========================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// ==========================================


// A. Function Declaration

function calculateTotal(price, quantity) {

    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener("click", function() {

    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").textContent =
        "Function Declaration\n" +
        "Price = 100\nQuantity = 2\nTotal = " + result;
});


// B. Function Expression

const calculateGST = function(amount) {

    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener("click", function() {

    let result = calculateGST(500);

    document.getElementById("functionOutput").textContent =
        "Function Expression\n" +
        "Amount = 500\nGST = " + result;
});


// C. Arrow Function

const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn").addEventListener("click", function() {

    let result = calculateDiscount(500);

    document.getElementById("functionOutput").textContent =
        "Arrow Function\n" +
        "Amount = 500\nDiscount (10%) = " + result;
});


// D. Anonymous Function

document.getElementById("anonymousBtn").addEventListener("click", function() {

    document.getElementById("functionOutput").textContent =
        "Anonymous Function Executed!\n" +
        "This function has no name.";
});


// E. IIFE Function

document.getElementById("iifeBtn").addEventListener("click", function() {

    (function() {

        document.getElementById("functionOutput").textContent =
            "IIFE executed immediately after definition!";

    })();

});


// Function with parameters
function addToCartDemo(item, quantity) {

    console.log("Item:", item);
    console.log("Quantity:", quantity);
}


// Function without parameters
function welcome() {

    console.log("Welcome to " + canteenName);
}


// Function with return value
function calculateBill(price, quantity) {

    return price * quantity;
}


// Function without explicit return value
function showMessage() {

    console.log("Order placed successfully");
}


// ==========================================
// MODULE 3: JAVASCRIPT EVENTS
// ==========================================


// A. Mouse Events

const mouseBox = document.getElementById("mouseBox");
const mouseOutput = document.getElementById("mouseOutput");

mouseBox.addEventListener("click", function() {

    mouseOutput.textContent = "Mouse Click Event Triggered!";
});

mouseBox.addEventListener("dblclick", function() {

    mouseOutput.textContent = "Double Click Event Triggered!";
});

mouseBox.addEventListener("mouseover", function() {

    mouseBox.classList.add("active");
    mouseOutput.textContent = "Mouse entered the box!";
});

mouseBox.addEventListener("mouseout", function() {

    mouseBox.classList.remove("active");
    mouseOutput.textContent = "Mouse left the box!";
});

mouseBox.addEventListener("mousedown", function() {

    mouseOutput.textContent = "Mouse button pressed!";
});

mouseBox.addEventListener("mouseup", function() {

    mouseOutput.textContent = "Mouse button released!";
});

mouseBox.addEventListener("mousemove", function(event) {

    mouseOutput.textContent =
        "Mouse Position: X = " + event.offsetX +
        ", Y = " + event.offsetY;
});


// Double click button
document.getElementById("doubleClickBtn").addEventListener("dblclick", function() {

    alert("Double click detected!");
});


// B. Keyboard Events

document.getElementById("keyboardInput").addEventListener("keydown", function(event) {

    document.getElementById("keyboardOutput").textContent =
        "Key Pressed: " + event.key;
});

document.getElementById("keyboardInput").addEventListener("keyup", function(event) {

    console.log("Key released:", event.key);
});


// C. Form Events

const demoForm = document.getElementById("demoForm");

const studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {

    this.style.backgroundColor = "#fff3cd";
});

studentName.addEventListener("blur", function() {

    this.style.backgroundColor = "white";
});

document.getElementById("demoQuantity").addEventListener("input", function() {

    console.log("Current quantity:", this.value);
});

demoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value;
    const quantity = document.getElementById("demoQuantity").value;

    document.getElementById("formOutput").textContent =
        "Student: " + name + " | Quantity: " + quantity;
});


// D. Search Input Event

document.getElementById("searchInput").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const foodCards = document.querySelectorAll(".food-card");

    foodCards.forEach(function(card) {

        const foodName = card.dataset.name.toLowerCase();

        if (foodName.includes(searchValue)) {

            card.style.display = "block";

        } else {

            card.style.display = "none";
        }

    });

});


// Additional keyup event
document.getElementById("searchInput").addEventListener("keyup", function() {

    document.getElementById("searchOutput").textContent =
        "Searching for: " + this.value;
});


// E. Window Events

window.addEventListener("resize", function() {

    document.getElementById("windowOutput").textContent =
        "Window Width: " + window.innerWidth +
        "px | Height: " + window.innerHeight + "px";
});

window.addEventListener("scroll", function() {

    console.log("Page scrolling...");
});


// ==========================================
// MODULE 4: EVENT HANDLING AND TRIGGERS
// ==========================================


// A. Inline Event Handling

function inlineMessage() {

    alert("Inline Event Handling Executed!");
}


// B. DOM Event Property

document.getElementById("domButton").onclick = function() {

    alert("DOM Event Property Executed!");
};


// C. addEventListener()

const listenerButton = document.getElementById("listenerBtn");

function listenerMessage() {

    document.getElementById("listenerOutput").textContent =
        "addEventListener() executed successfully!";
}

listenerButton.addEventListener("click", listenerMessage);


// D. removeEventListener()

document.getElementById("removeListenerBtn").addEventListener("click", function() {

    listenerButton.removeEventListener("click", listenerMessage);

    document.getElementById("listenerOutput").textContent =
        "Event Listener Removed!";
});

document.getElementById("restoreListenerBtn").addEventListener("click", function() {

    listenerButton.removeEventListener("click", listenerMessage);
    listenerButton.addEventListener("click", listenerMessage);

    document.getElementById("listenerOutput").textContent =
        "Event Listener Restored!";
});


// E. click() - Automatically triggering another button

document.getElementById("actualAddBtn").addEventListener("click", function() {

    addFood("Veg Fried Rice", 80);

});

document.getElementById("autoAddBtn").addEventListener("click", function() {

    document.getElementById("actualAddBtn").click();

    document.getElementById("triggerOutput").textContent =
        "Auto Add triggered the Add Test Item button!";
});


// F. dispatchEvent()

const cartElement = document.getElementById("cartBody");

cartElement.addEventListener("cartUpdated", function() {

    document.getElementById("triggerOutput").textContent =
        "Custom cart update event received!";
});

document.getElementById("dispatchBtn").addEventListener("click", function() {

    const event = new Event("cartUpdated");

    cartElement.dispatchEvent(event);

});


// G. CustomEvent()

document.addEventListener("orderPlaced", function(event) {

    document.getElementById("triggerOutput").textContent =
        "Order ID: " + event.detail.orderId +
        " | Status: " + event.detail.status;

});

document.getElementById("customEventBtn").addEventListener("click", function() {

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {

            orderId: 101,
            status: "Success"

        }

    });

    document.dispatchEvent(orderEvent);

});


// ==========================================
// MODULE 5: POPUP BOXES
// ==========================================


// Alert Box

document.getElementById("alertBtn").addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");

});


// Confirm Box

document.getElementById("confirmBtn").addEventListener("click", function() {

    let result = confirm("Do you want to place the order?");

    if (result) {

        alert("Order Confirmed!");

    } else {

        alert("Order Cancelled!");

    }

});


// Prompt Box

document.getElementById("promptBtn").addEventListener("click", function() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("customerOutput").textContent =
            "Welcome, " + customerName + "!";

    } else {

        document.getElementById("customerOutput").textContent =
            "No customer name entered.";

    }

});


// ==========================================
// MINI APPLICATION: FOOD ORDERING SYSTEM
// ==========================================


// Add Food to Cart

function addFood(name, price) {

    if (cartItems[name]) {

        cartItems[name].quantity++;

    } else {

        cartItems[name] = {

            price: price,
            quantity: 1

        };

    }

    updateCart();

    // Dispatch custom event after adding item

    const event = new Event("cartUpdated");

    document.getElementById("cartBody").dispatchEvent(event);

}


// Connect all Add to Cart buttons

document.querySelectorAll(".add-food").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        addFood(name, price);

    });

});


// Increase Quantity

function increaseQuantity(name) {

    if (cartItems[name]) {

        cartItems[name].quantity++;

        updateCart();

    }

}


// Decrease Quantity

function decreaseQuantity(name) {

    if (cartItems[name]) {

        cartItems[name].quantity--;

        if (cartItems[name].quantity <= 0) {

            delete cartItems[name];

        }

        updateCart();

    }

}


// Remove Item

function removeItem(name) {

    delete cartItems[name];

    updateCart();

}


// Update Shopping Cart

function updateCart() {

    const cartBody = document.getElementById("cartBody");

    cartBody.innerHTML = "";

    let subtotal = 0;

    const items = Object.keys(cartItems);

    if (items.length === 0) {

        cartBody.innerHTML =
            '<tr><td colspan="5">Your cart is empty</td></tr>';

    }


    items.forEach(function(name) {

        const item = cartItems[name];

        const itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${name}</td>

            <td>₹${item.price}</td>

            <td>
                <button class="quantity-btn"
                    data-action="decrease"
                    data-name="${name}">−</button>

                ${item.quantity}

                <button class="quantity-btn"
                    data-action="increase"
                    data-name="${name}">+</button>

                <input class="quantity-input"
                    type="number"
                    min="1"
                    value="${item.quantity}"
                    data-name="${name}"
                    aria-label="Quantity for ${name}">
            </td>

            <td>₹${itemTotal}</td>

            <td>
                <button class="remove-btn"
                    data-action="remove"
                    data-name="${name}">Remove</button>
            </td>
        `;

        cartBody.appendChild(row);

    });


    // GST Calculation

    let gst = subtotal * gstRate / 100;


    // Discount Calculation using Arrow Function

    let discount = calculateDiscount(subtotal);


    // Final Bill

    let finalTotal = subtotal + gst - discount;


    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);

}


// Handle Cart Buttons using Event Delegation

document.getElementById("cartBody").addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const name = button.dataset.name;
    const action = button.dataset.action;

    if (action === "increase") {

        increaseQuantity(name);

    } else if (action === "decrease") {

        decreaseQuantity(name);

    } else if (action === "remove") {

        removeItem(name);

    }

});


// Quantity Change Event

document.getElementById("cartBody").addEventListener("change", function(event) {

    if (!event.target.classList.contains("quantity-input")) {
        return;
    }

    const name = event.target.dataset.name;

    const quantity = Math.floor(Number(event.target.value));

    if (!cartItems[name]) return;

    if (quantity < 1 || !Number.isFinite(quantity)) {

        event.target.value = cartItems[name].quantity;
        return;

    }

    cartItems[name].quantity = quantity;

    updateCart();

});


// ==========================================
// PLACE ORDER
// ==========================================

document.getElementById("placeOrderBtn").addEventListener("click", function() {

    const items = Object.keys(cartItems);

    if (items.length === 0) {

        alert("Please add food items to your cart first!");

        return;

    }


    // Confirm Popup

    let confirmation = confirm(
        "Are you sure you want to place this order?"
    );

    if (!confirmation) {

        alert("Order Cancelled!");

        return;

    }


    // Prompt Popup

    let customerName = prompt("Enter your name:");

    if (customerName === null || customerName.trim() === "") {

        alert("Please enter a valid customer name!");

        return;

    }


    // Calculate Final Amount

    let subtotal = 0;

    items.forEach(function(name) {

        subtotal += cartItems[name].price *
                    cartItems[name].quantity;

    });

    let gst = subtotal * gstRate / 100;

    let discount = calculateDiscount(subtotal);

    let finalTotal = subtotal + gst - discount;


    // Order Success

    totalOrders++;

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {

            orderId: totalOrders,
            status: "Success"

        }

    });

    document.dispatchEvent(orderEvent);


    alert(
        "ORDER PLACED SUCCESSFULLY!\n\n" +
        "Customer: " + customerName + "\n" +
        "Subtotal: ₹" + subtotal.toFixed(2) + "\n" +
        "GST: ₹" + gst.toFixed(2) + "\n" +
        "Discount: ₹" + discount.toFixed(2) + "\n" +
        "Final Amount: ₹" + finalTotal.toFixed(2)
    );


    // Empty Cart After Successful Order

    cartItems = {};

    updateCart();

});


// ==========================================
// IIFE - APPLICATION INITIALIZATION
// ==========================================

(function() {

    console.log("Campus Canteen Application Initialized!");

    console.log("Canteen Name:", canteenName);

    console.log("GST Rate:", gstRate + "%");

    welcome();

    updateCart();

})();