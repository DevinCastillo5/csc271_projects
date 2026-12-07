/*
Name: Devin Castillo
Date: 12/6/2026
Description: Creates and manages client records, workout plans, sessions, and progress.
*/

class Client {
    constructor(name, email, goals, experienceLevel, workoutPlan, progress, sessionsCompleted) {
        this.name = name;
        this.email = email;
        this.goals = goals;
        this.experienceLevel = experienceLevel;
        this.workoutPlan = workoutPlan;
        this.progress = progress;
        this.sessionsCompleted = sessionsCompleted;
    }

    updateInformation(name, email, goals, experienceLevel) {
        this.name = name;
        this.email = email;
        this.goals = goals;
        this.experienceLevel = experienceLevel;
    }

    assignWorkoutPlan(plan) {
        this.workoutPlan = plan;
    }

    recordCompletedSession() {
        this.sessionsCompleted += 1;
    }

    trackProgress(progress) {
        this.progress = progress;
    }
}

let clients = [
    new Client("Nick Baker", "nickbaker958@gmail.com", "Build strength and improve consistency", "Beginner", "3-day full-body strength", 25, 4),
    new Client("Eva Cook", "eva,cook@gmail.com", "Improve mobility and flexibility", "Intermediate", "Mobility and active recovery", 60, 9),
    new Client("Adam Rivera", "adamriveraaa@gmail.com", "Build muscle", "Advanced", "4-day hypertrophy split", 45, 7)
];

const clientForm = document.getElementById("client-form");
const clientNameInput = document.getElementById("client-name");
const clientEmailInput = document.getElementById("client-email");
const clientGoalsInput = document.getElementById("client-goals");
const clientExperienceInput = document.getElementById("client-experience");
const clientWorkoutPlanInput = document.getElementById("client-workout-plan");
const clientProgressInput = document.getElementById("client-progress");
const clientSubmitButton = document.getElementById("client-submit");
const cancelEditButton = document.getElementById("cancel-edit");
const clientStatus = document.getElementById("client-status");
const clientsList = document.getElementById("clients-list");
const clientSearchInput = document.getElementById("client-search");
let editingClient = null;

function addText(parent, tagName, text) {
    const element = document.createElement(tagName);
    element.textContent = text;
    parent.appendChild(element);
    return element;
}

function addButton(parent, text, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "buttons client-small-button";
    button.textContent = text;
    button.addEventListener("click", action);
    parent.appendChild(button);
}

function renderClients() {
    const searchText = clientSearchInput.value.trim().toLowerCase();
    const matchingClients = clients.filter(function (client) {
        return `${client.name} ${client.email} ${client.goals}`.toLowerCase().includes(searchText);
    });

    clientsList.replaceChildren();

    matchingClients.forEach(function (client, index) {
        const card = document.createElement("article");
        card.className = "client-card";

        addText(card, "h3", client.name);

        const email = document.createElement("p");
        const emailLink = document.createElement("a");
        emailLink.href = `mailto:${client.email}`;
        emailLink.textContent = client.email;
        email.append("Email: ", emailLink);
        card.appendChild(email);

        // add client details to p elements in the card
        addText(card, "p", `Goals: ${client.goals}`);
        addText(card, "p", `Experience: ${client.experienceLevel}`);
        addText(card, "p", `Workout plan: ${client.workoutPlan || "Not assigned"}`);
        addText(card, "p", `Completed sessions: ${client.sessionsCompleted}`);
        addText(card, "p", `Progress: ${client.progress}%`);

        const progressBar = document.createElement("progress");
        progressBar.max = 100;
        progressBar.value = client.progress;
        progressBar.setAttribute("aria-label", `${client.name}'s training progress`);
        card.appendChild(progressBar);

        const planInput = document.createElement("input");
        planInput.type = "text";
        planInput.value = client.workoutPlan;
        planInput.placeholder = "Enter a workout plan";
        planInput.setAttribute("aria-label", `Workout plan for ${client.name}`);
        card.appendChild(planInput);
        addButton(card, "Save Plan", function () {
            client.assignWorkoutPlan(planInput.value.trim());
            clientStatus.textContent = `Workout plan updated for ${client.name}.`;
            renderClients();
        });

        const progressInput = document.createElement("input");
        progressInput.type = "number";
        progressInput.min = 0;
        progressInput.max = 100;
        progressInput.value = client.progress;
        progressInput.setAttribute("aria-label", `Progress percentage for ${client.name}`);
        card.appendChild(progressInput);
        addButton(card, "Update Progress", function () {
            const progress = Number(progressInput.value);
            if (progressInput.value === "" || progress < 0 || progress > 100) {
                clientStatus.textContent = "Progress must be a number from 0 to 100.";
                return;
            }
            client.trackProgress(progress);
            clientStatus.textContent = `Progress updated for ${client.name}.`;
            renderClients();
        });

        addButton(card, "Record Session", function () {
            client.recordCompletedSession();
            clientStatus.textContent = `Completed session recorded for ${client.name}.`;
            renderClients();
        });
        addButton(card, "Edit", function () {
            editingClient = client;
            clientNameInput.value = client.name;
            clientEmailInput.value = client.email;
            clientGoalsInput.value = client.goals;
            clientExperienceInput.value = client.experienceLevel;
            clientWorkoutPlanInput.value = client.workoutPlan;
            clientProgressInput.value = client.progress;
            clientSubmitButton.textContent = "Save Changes";
            cancelEditButton.hidden = false;
            document.getElementById("client-form-heading").textContent = `Edit ${client.name}`;
        });
        addButton(card, "Remove", function () {
            clients.splice(clients.indexOf(client), 1);
            if (editingClient === client) {
                resetForm();
            }
            clientStatus.textContent = `${client.name} was removed.`;
            renderClients();
        });

        clientsList.appendChild(card);
        if (index < matchingClients.length - 1) {
            clientsList.appendChild(document.createElement("hr"));
        }
    });

    if (matchingClients.length === 0) {
        const message = clients.length === 0
            ? "No clients yet. Add a client using the form above."
            : "No clients match your search.";
        addText(clientsList, "p", message);
    }

    const totalSessions = clients.reduce(function (total, client) {
        return total + client.sessionsCompleted;
    }, 0);
    const progressTotal = clients.reduce(function (total, client) {
        return total + client.progress;
    }, 0);

    document.getElementById("client-count").textContent = clients.length;
    document.getElementById("session-count").textContent = totalSessions;
    document.getElementById("average-progress").textContent = clients.length > 0
        ? `${Math.round(progressTotal / clients.length)}%`
        : "0%";
}

function resetForm() {
    clientForm.reset();
    clientProgressInput.value = 0;
    editingClient = null;
    clientSubmitButton.textContent = "Add Client";
    cancelEditButton.hidden = true;
    document.getElementById("client-form-heading").textContent = "Add a Client";
}

clientForm.addEventListener("submit", function (event) {
    // no default form submission
    event.preventDefault();

    const name = clientNameInput.value.trim();
    const email = clientEmailInput.value.trim();
    const goals = clientGoalsInput.value.trim();
    const progress = Number(clientProgressInput.value);

    if (!clientForm.reportValidity() || name.length < 2 || goals === "") {
        clientStatus.textContent = "Enter a name, email, fitness goal, and valid progress.";
        return;
    }

    if (editingClient) {
        editingClient.updateInformation(name, email, goals, clientExperienceInput.value);
        editingClient.assignWorkoutPlan(clientWorkoutPlanInput.value.trim());
        editingClient.trackProgress(progress);
        clientStatus.textContent = `${editingClient.name}'s information was updated.`;
    } else {
        clients.push(new Client(
            name,
            email,
            goals,
            clientExperienceInput.value,
            clientWorkoutPlanInput.value.trim(),
            progress,
            0
        ));
        clientStatus.textContent = `${name} was added to your clients.`;
    }

    resetForm();
    renderClients();
});

cancelEditButton.addEventListener("click", resetForm);
clientSearchInput.addEventListener("input", renderClients);

renderClients();
