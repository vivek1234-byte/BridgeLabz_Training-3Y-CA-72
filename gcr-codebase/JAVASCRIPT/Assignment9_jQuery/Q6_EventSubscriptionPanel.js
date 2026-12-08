/*
 * Q6 – Event Subscription Panel
 * 1. Subscribe -> enable notifications.
 * 2. Unsubscribe -> disable notifications.
 * 3. Dynamically add new subscription topics -> attach .on() click events.
 * 4. Remove specific subscription -> detach .off() event.
 * 5. Show success message -> dynamically inserted into DOM on action.
 */

$(document).ready(function () {
    let notificationsEnabled = true;

    // 5. Helper: dynamically insert a success banner into the DOM and fade it out
    function showSuccessMessage(message) {
        const $msg = $('<div class="success-toast"></div>').text(message);
        $("#feedbackArea").empty().append($msg);
    }

    // 1. Subscribe -> enable global notifications and topic controls
    $("#subscribeAllBtn").on("click", function () {
        notificationsEnabled = true;
        $("#notificationStatus")
            .removeClass("disabled")
            .text("Notifications: Enabled");
        $(".toggle-topic-btn").prop("disabled", false);
        showSuccessMessage("Notifications enabled. You can manage individual topics below.");
    });

    // 2. Unsubscribe -> disable global notifications and pause topic toggles
    $("#unsubscribeAllBtn").on("click", function () {
        notificationsEnabled = false;
        $("#notificationStatus")
            .addClass("disabled")
            .text("Notifications: Disabled");
        $(".toggle-topic-btn").prop("disabled", true);
        showSuccessMessage("Notifications disabled across all subscriptions.");
    });

    // Helper: attach .on() click handlers directly to a topic item's buttons
    function bindTopicEvents($item) {
        const $toggleBtn = $item.find(".toggle-topic-btn");
        const $removeBtn = $item.find(".remove-topic-btn");

        // 3. Attach click handler using .on()
        $toggleBtn.on("click.subscription", function () {
            if (!notificationsEnabled) return;
            const topicName = $item.find(".topic-name").text();
            const isSubscribed = $item.hasClass("subscribed");

            $item.toggleClass("subscribed");
            if (isSubscribed) {
                $(this).text("Subscribe").removeClass("neutral");
                showSuccessMessage('Unsubscribed from "' + topicName + '".');
            } else {
                $(this).text("Unsubscribe").addClass("neutral");
                showSuccessMessage('Subscribed to "' + topicName + '"!');
            }
        });

        // 4. Detach event handlers using .off() before removing the topic from the DOM
        $removeBtn.on("click.subscription", function () {
            const topicName = $item.find(".topic-name").text();
            $toggleBtn.off("click.subscription");
            $removeBtn.off("click.subscription");
            $item.slideUp(180, function () {
                $(this).remove();
            });
            showSuccessMessage('Removed "' + topicName + '" and detached its event listeners.');
        });
    }

    // Bind initial 5 topics
    $("#topicList .topic-item").each(function () {
        bindTopicEvents($(this));
    });

    // 3. Dynamically create a new subscription topic and attach .on() events
    $("#addTopicForm").on("submit", function (event) {
        event.preventDefault();
        const topicTitle = $("#newTopicInput").val().trim();
        if (!topicTitle) return;

        const $newItem = $(`
            <li class="topic-item subscribed">
                <span class="topic-name"></span>
                <div class="topic-actions">
                    <button class="toggle-topic-btn neutral" type="button">Unsubscribe</button>
                    <button class="remove-topic-btn warn" type="button">Remove</button>
                </div>
            </li>
        `);
        $newItem.find(".topic-name").text(topicTitle);

        if (!notificationsEnabled) {
            $newItem.find(".toggle-topic-btn").prop("disabled", true);
        }

        // Attach .on() click events to the newly created DOM element
        bindTopicEvents($newItem);
        $("#topicList").append($newItem);
        $("#newTopicInput").val("").focus();
        showSuccessMessage('Added new topic "' + topicTitle + '" and subscribed!');
    });
});
