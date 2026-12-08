/*
 * Q5 – Team Members Directory
 * 1. Click a manager -> highlight all direct reports.
 * 2. Hover on an employee -> show contact info using .next().
 * 3. Click on a department -> change background of all members in that department using .children().
 * 4. Select a random employee -> highlight sibling employees.
 * 5. Collapse/expand team using .parent() and .find().
 */

$(document).ready(function () {
    // 1. Click a manager -> find and highlight all direct reports sharing data-manager
    $(".manager").on("click", function (event) {
        event.stopPropagation();
        const managerId = $(this).data("manager");

        $(".employee").removeClass("highlight-report");
        $('.employee[data-manager="' + managerId + '"]').addClass("highlight-report");
    });

    // 2. Hover on an employee -> reveal adjacent .contact-info element using .next()
    $(".employee").hover(
        function () {
            $(this).next(".contact-info").stop(true, true).slideDown(150);
        },
        function () {
            $(this).next(".contact-info").stop(true, true).slideUp(150);
        }
    );

    // 3. Click on a department -> use .children() to change background of members inside .reports-list
    $(".department").on("click", function () {
        const $reportsList = $(this).children(".reports-list");
        $reportsList.children(".employee").toggleClass("dept-member-bg");
    });

    // 4. Select a random employee -> highlight all sibling .employee items via .siblings()
    $("#randomEmployeeBtn").on("click", function () {
        const $employees = $(".employee");
        const randomIndex = Math.floor(Math.random() * $employees.length);
        const $selected = $employees.eq(randomIndex);

        $employees.removeClass("highlight-sibling highlight-report");
        $selected.addClass("highlight-report");
        $selected.siblings(".employee").addClass("highlight-sibling");
    });

    // 5. Collapse/expand team using .parent() and .find()
    $(".toggle-team-btn").on("click", function (event) {
        event.stopPropagation();
        const $btn = $(this);
        // Traverse from button -> .dept-header -> .department using .parent(), then .find() the team list
        const $department = $btn.parent().parent();
        const $teamList = $department.find(".reports-list");

        $teamList.slideToggle(220, function () {
            $btn.text($teamList.is(":visible") ? "Collapse Team" : "Expand Team");
        });
    });

    // Reset all visual highlights
    $("#resetDirectoryBtn").on("click", function () {
        $(".employee").removeClass("highlight-report highlight-sibling dept-member-bg");
    });
});
