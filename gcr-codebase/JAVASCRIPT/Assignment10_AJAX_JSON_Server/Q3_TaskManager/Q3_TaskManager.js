/*
 * Q3 – Task Manager With Filters (jQuery AJAX + Query Params)
 * Endpoint: http://localhost:3003/tasks
 */

$(document).ready(function () {
    const API_URL = "http://localhost:3003/tasks";
    const $taskList = $("#taskList");
    const $filter = $("#taskFilter");
    const $error = $("#taskError");

    function buildQueryParams(filterValue) {
        if (filterValue === "Low" || filterValue === "Medium" || filterValue === "High") {
            return { priority: filterValue };
        }
        if (filterValue === "completed") {
            return { completed: true };
        }
        return {};
    }

    function renderTasks(tasks) {
        $taskList.empty();

        if (!tasks || tasks.length === 0) {
            $taskList.html('<li class="task-item">No tasks match the selected filter.</li>');
            return;
        }

        tasks.forEach(function (task) {
            const $li = $('<li class="task-item"></li>').toggleClass("done", Boolean(task.completed));
            const $left = $('<div class="task-left"></div>');

            const $checkbox = $('<input type="checkbox" class="task-checkbox">')
                .prop("checked", Boolean(task.completed))
                .data("id", task.id);

            const $title = $('<span class="task-title"></span>').text(task.title);
            const $badge = $('<span class="priority-badge"></span>')
                .addClass("prio-" + task.priority)
                .text(task.priority + " Priority");

            $left.append($checkbox, $title);
            $li.append($left, $badge);
            $taskList.append($li);
        });
    }

    // GET /tasks with optional query parameters (?priority=... or ?completed=true)
    function loadTasks() {
        $error.hide();
        const params = buildQueryParams($filter.val());

        $.ajax({
            url: API_URL,
            method: "GET",
            data: params,
            dataType: "json",
            success: function (tasks) {
                renderTasks(tasks);
            },
            error: function () {
                $error.text("Unable to load tasks from port 3003. Ensure json-server is running.").show();
            }
        });
    }

    // Reload list using jQuery AJAX query params whenever filter dropdown changes
    $filter.on("change", loadTasks);

    // Toggle task completion via PATCH request when checkbox is clicked
    $taskList.on("change", ".task-checkbox", function () {
        const $checkbox = $(this);
        const taskId = $checkbox.data("id");
        const completed = $checkbox.is(":checked");
        const $item = $checkbox.closest(".task-item");

        $item.toggleClass("done", completed);

        $.ajax({
            url: API_URL + "/" + encodeURIComponent(taskId),
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: completed }),
            success: function () {
                // If viewing only completed tasks, reload so unchecked tasks disappear
                if ($filter.val() === "completed") {
                    loadTasks();
                }
            },
            error: function () {
                // Revert checkbox and class if PATCH fails
                $checkbox.prop("checked", !completed);
                $item.toggleClass("done", !completed);
                $error.text("Failed to update task status.").show();
            }
        });
    });

    loadTasks();
});
