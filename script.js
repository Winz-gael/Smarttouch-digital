
// ======================================
// SMARTTOUCH DIGITAL SERVICES
// JavaScript functionality
// ======================================

// Replace this with your business WhatsApp number.
// Use international format without + or spaces.
// Example format: 2547XXXXXXXX
const WHATSAPP_NUMBER = "254798159034";

// Get the order form
const orderForm = document.getElementById("orderForm");

// Get the message area
const formMessage = document.getElementById("formMessage");

// Listen for form submission
if (orderForm) {
    orderForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get customer information
        const customerName =
            document.getElementById("customerName").value.trim();

        const service =
            document.getElementById("service").value;

        const details =
            document.getElementById("details").value.trim();

        // Check required information
        if (!customerName || !service || !details) {
            formMessage.textContent =
                "Please fill in all the required fields.";

            formMessage.style.color = "red";
            return;
        }

        // Check whether the WhatsApp number has been configured
        if (WHATSAPP_NUMBER === "2547XXXXXXXX") {
            formMessage.textContent =
                "The business WhatsApp number has not been configured yet.";

            formMessage.style.color = "red";
            return;
        }

        // Prepare the customer order message
        const message =
            "Hello SmartTouch Digital Services!\n\n" +
            "I would like to request your services.\n\n" +
            "Customer Name: " + customerName + "\n" +
            "Service Required: " + service + "\n" +
            "Additional Details: " + details + "\n\n" +
            "Thank you.";

        // Convert the message into a WhatsApp URL
        const whatsappURL =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodeURIComponent(message);

        // Display confirmation
        formMessage.textContent =
            "Your order message is ready. Opening WhatsApp...";

        formMessage.style.color = "green";

        // Open WhatsApp
        window.open(whatsappURL, "_blank");
    });
}
