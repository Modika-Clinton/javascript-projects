"use strict";

//show the dialog on load if the consent cookie isn't set.
window.addEventListener("DOMContentLoaded", () => {
    const dialog = document.getElementById("cookie-dialog");
    const rejectCookies = document.getElementById("reject-btn");
    const acceptCookies = document.getElementById("accept-btn");

    // Helper function to set a cookie
    function setCookie(name, value, days) {
        const maxAge = days * 24 * 60 * 60; // Convert days to seconds
        document.cookie = `${name}=${value}; max-age=${maxAge}; path=/; sameSite=lax`;
}

    //Helper function to check if a cookie exists
    function hasCookie(name) {
        return document.cookie.split("; ").some((row) =>
        row.startsWith(`${name}=`));
}


    if (!hasCookie("cookie_consent")) {
        dialog.showModal(); // Opens as a modal with a backdrop
    // Use dialog.show() instead if you want a non-blocking banner
    }

    // Handle Accept
    acceptCookies.addEventListener("click", () => {
        setCookie("cookie_consent", "accepted", 30); // Expires in 30 days
    dialog.close();
});

    // Handle Decline
    rejectCookies.addEventListener("click", () => {
        setCookie("cookie_consent", "rejected", 30);
    dialog.close();
});

});