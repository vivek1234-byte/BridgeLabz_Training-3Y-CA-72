/*
 * Q1 – Welcome Page Greeting
 * 1. On page load -> display a personalized greeting based on time of day (Morning/Afternoon/Evening).
 * 2. Button "Change Greeting" -> changes text to a motivational quote.
 * 3. Toggle visibility of a welcome message using another button.
 * 4. Show an alert when greeting is clicked.
 */

$(document).ready(function () {
    // Track current quote index when cycling through the 5+ quotes in the DOM
    let quoteIndex = 0;

    // Collect motivational quotes from the semantic <ol> list using .map()
    const quotes = $("#quoteCollection li").map(function () {
        return $(this).text();
    }).get();

    // Helper: compute greeting message from the user's current local hour
    function getTimeBasedGreeting() {
        const hour = new Date().getHours();
        if (hour < 12) {
            return {
                title: "Good Morning, Visitor!",
                subtitle: "Start your day with clarity and curiosity."
            };
        } else if (hour < 17) {
            return {
                title: "Good Afternoon, Visitor!",
                subtitle: "Keep up the momentum through the afternoon."
            };
        }
        return {
            title: "Good Evening, Visitor!",
            subtitle: "Great time to reflect, learn, and build something new."
        };
    }

    // 1. Display personalized time-based greeting as soon as the DOM is ready
    function applyTimeGreeting() {
        const greeting = getTimeBasedGreeting();
        $("#greetingTitle").text(greeting.title);
        $("#greetingSub").text(greeting.subtitle);
        $("#quoteCollection li").removeClass("active-quote");
    }

    applyTimeGreeting();

    // 2. "Change Greeting" button updates the banner text to a motivational quote
    $("#changeGreetingBtn").on("click", function () {
        const chosenQuote = quotes[quoteIndex];
        $("#greetingTitle").text("Daily Motivation");
        $("#greetingSub").text('"' + chosenQuote + '"');

        // Highlight the active quote in the list
        $("#quoteCollection li")
            .removeClass("active-quote")
            .eq(quoteIndex)
            .addClass("active-quote");

        // Advance cyclically through all quotes
        quoteIndex = (quoteIndex + 1) % quotes.length;
    });

    // Optional convenience: clicking any quote item directly sets it as the greeting
    $("#quoteCollection").on("click", "li", function () {
        const index = $(this).index();
        quoteIndex = index;
        $("#changeGreetingBtn").trigger("click");
    });

    // Reset button restores the original time-based greeting
    $("#resetGreetingBtn").on("click", applyTimeGreeting);

    // 3. Toggle visibility of the welcome message panel using .slideToggle()
    $("#toggleWelcomeBtn").on("click", function () {
        $("#welcomeMessage").slideToggle(250);
    });

    // 4. Show an alert dialog displaying the current greeting when the banner is clicked
    $("#greetingBanner").on("click", function () {
        const currentTitle = $("#greetingTitle").text();
        const currentSub = $("#greetingSub").text();
        alert(currentTitle + "\n" + currentSub);
    });
});
