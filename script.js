console.log("NEON Global Trade Website Loaded Successfully!");

const formSubmitURL =
    "https://formsubmit.co/ajax/abiramik0104@gmail.com";

function handleFormSubmission(formId, messageId) {

    const form = document.getElementById(formId);
    const message = document.getElementById(messageId);

    if (!form || !message) return;

    form.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton =
    form.querySelector('button[type="submit"]');

if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
}

        message.textContent = "";

        try {

            const response = await fetch(formSubmitURL, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    "Accept": "application/json"
                }
            });

            const result = await response.json();

            if (response.ok &&
                (result.success === "true" ||
                 result.success === true)) {

                message.textContent =
                    "Thank you! Your enquiry has been submitted successfully.";

                form.reset();

            } else {

                message.textContent =
                    "Submission failed. Please try again.";

            }

        } catch (error) {

            message.textContent =
                "Unable to submit your enquiry. Please try again.";

        } finally {

    if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Enquiry →";
    }

}

    });
}

// Hero Enquiry Form
handleFormSubmission("tradeForm", "formMessage");

// Contact Enquiry Form
handleFormSubmission("contactForm", "contactMessage");