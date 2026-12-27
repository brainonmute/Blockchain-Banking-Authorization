
// KANENUS - User Interface
// Format an amount in Ethiopian Birr
export function formatETB(amount) {
    return new Intl.NumberFormat("en-ET", {
        style: "currency",
        currency: "ETB",
        minimumFractionDigits: 2
    }).format(amount);
}

// Display the Dashboard information
export function renderDashboard(data) {

    // Update simulated group balance
    document.getElementById("group-balance").textContent =
        formatETB(data.balance);

    // Count requests by status
    const pending = data.requests.filter(
        request => request.status === "Pending"
    ).length;

    const authorized = data.requests.filter(
        request => request.status === "Authorized"
    ).length;

    const expired = data.requests.filter(
        request => request.status === "Expired"
    ).length;

    // Display request counts
    document.getElementById("pending-count").textContent = pending;

    document.getElementById("authorized-count").textContent = authorized;

    document.getElementById("expired-count").textContent = expired;

    // Find the recent requests area
    const requestsContainer =
        document.getElementById("recent-requests");

    const emptyState =
        document.getElementById("dashboard-empty-state");

    // Handle the empty state
    if (data.requests.length === 0) {
        requestsContainer.hidden = true;
        emptyState.hidden = false;
        return;
    }

    // Show requests and hide empty state
    requestsContainer.hidden = false;
    emptyState.hidden = true;

    // Clear previous request information
    requestsContainer.replaceChildren();

    // Display the three most recent requests
    const recentRequests = [...data.requests]
        .sort((a, b) => b.id - a.id)
        .slice(0, 3);

    recentRequests.forEach(request => {

        const item = document.createElement("div");
        item.className = "recent-request-item";

        const details = document.createElement("div");

        const requestTitle = document.createElement("strong");
        requestTitle.textContent = `Request #${request.id}`;

        const recipient = document.createElement("p");
        recipient.textContent = `Recipient: ${request.recipient}`;

        details.append(requestTitle, recipient);

        const amountDetails = document.createElement("div");

        const amount = document.createElement("strong");
        amount.textContent = formatETB(request.amount);

        const status = document.createElement("span");
        status.className =
            `history-status ${request.status.toLowerCase()}`;
        status.textContent = request.status;

        amountDetails.append(amount, status);

        item.append(details, amountDetails);

        requestsContainer.appendChild(item);
    });
}
// Display the Approvals section
export function renderApprovals(data) {

    const pendingState =
        document.getElementById("approvals-pending-state");

    const emptyState =
        document.getElementById("approvals-empty-state");

    const request = data.request;

    // No request exists
    if (!request) {
        pendingState.hidden = true;
        emptyState.hidden = false;
        return;
    }

    // Show request and hide empty state
    pendingState.hidden = false;
    emptyState.hidden = true;

    // Update request information
    document.getElementById("approval-request-label").textContent =
        `REQUEST #${request.id}`;

    document.getElementById("approval-amount").textContent =
        formatETB(request.amount);

    document.getElementById("approval-requester").textContent =
        request.requester;

    document.getElementById("approval-recipient").textContent =
        request.recipient;

    document.getElementById("approval-request-id").textContent =
        `#${request.id}`;

    // Update status
    const status = document.getElementById("approval-status");

    status.textContent = request.status;
    status.className =
        `status-badge ${request.status.toLowerCase()}`;

    // Update approval progress
    const approvals = request.approvals;
    const progress = Math.min(approvals, 2);

    document.getElementById("approval-count").textContent =
        `${progress} of 2 approvals`;

    document.getElementById("approval-progress-fill").style.width =
        `${progress * 50}%`;

    // Update progress message
    const message =
        document.getElementById("approval-progress-message");

    if (progress === 0) {
        message.textContent =
            "Two authorized signatories must approve this request.";
    } else if (progress === 1) {
        message.textContent =
            "One more authorized signatory must approve this request.";
    } else {
        message.textContent =
            "This request has received the required approvals.";
    }

    // Show or hide the Approve button
    const approveButton =
        document.getElementById("approve-request-button");

    approveButton.hidden =
        !data.canApprove || request.status !== "Pending";
}

// Display the Transaction History section
export function renderHistory(data) {

    const listState =
        document.getElementById("history-list-state");

    const emptyState =
        document.getElementById("history-empty-state");

    const tableBody =
        document.getElementById("history-table-body");

    const recordCount =
        document.getElementById("history-record-count");

    const requests = data.requests;

    // No transaction history
    if (requests.length === 0) {
        listState.hidden = true;
        emptyState.hidden = false;
        return;
    }

    // Show history and hide empty state
    listState.hidden = false;
    emptyState.hidden = true;

    // Update record count
    recordCount.textContent =
        `${requests.length} Records`;

    // Clear previous records
    tableBody.replaceChildren();

    // Display newest requests first
    const sortedRequests = [...requests].sort(
        (a, b) => b.id - a.id
    );

    sortedRequests.forEach(request => {

        const row = document.createElement("tr");

        // Request ID
        const idCell = document.createElement("td");
        idCell.textContent = `#${request.id}`;

        // Amount
        const amountCell = document.createElement("td");
        amountCell.textContent = formatETB(request.amount);

        // Requester
        const requesterCell = document.createElement("td");
        requesterCell.textContent = request.requester;

        // Status
        const statusCell = document.createElement("td");
        const statusBadge = document.createElement("span");

        statusBadge.className =
            `history-status ${request.status.toLowerCase()}`;

        statusBadge.textContent = request.status;
        statusCell.appendChild(statusBadge);

        // Bank processing status
        const processingCell = document.createElement("td");

        processingCell.textContent =
            request.processed ? "Processed" : "Not processed";

        // Add all cells to the row
        row.append(
            idCell,
            amountCell,
            requesterCell,
            statusCell,
            processingCell
        );

        tableBody.appendChild(row);
    });
}

// Display the Group Members section
export function renderMembers(data) {

    const signatoriesList =
        document.getElementById("authorized-signatories-list");

    const ordinaryMembersList =
        document.getElementById("ordinary-members-list");

    const ordinaryMembersEmpty =
        document.getElementById("ordinary-members-empty");

    const ordinaryMemberCount =
        document.getElementById("ordinary-member-count");

    const signatoryCount =
        document.getElementById("signatory-count");

    // Create a member card
    function createMemberCard(member, type, index) {

        const card = document.createElement("div");
        card.className = "member-card";

        const avatar = document.createElement("div");
        avatar.className =
            type === "signer"
                ? "member-avatar"
                : "member-avatar ordinary";

        avatar.textContent =
            type === "signer" ? `S${index + 1}` : `M${index + 1}`;

        const info = document.createElement("div");
        info.className = "member-info";

        const name = document.createElement("h3");
        name.textContent = member.name;

        const address = document.createElement("p");
        address.textContent = member.address;

        const role = document.createElement("span");
        role.className =
            type === "signer"
                ? "member-role signer"
                : "member-role ordinary-role";

        role.textContent =
            type === "signer"
                ? "Authorized Signatory"
                : "Ordinary Member";

        info.append(name, address, role);
        card.append(avatar, info);

        return card;
    }

    // Display authorized signatories
    signatoriesList.replaceChildren();

    data.signatories.forEach((member, index) => {
        signatoriesList.appendChild(
            createMemberCard(member, "signer", index)
        );
    });

    signatoryCount.textContent =
        `${data.signatories.length} Signatories`;

    // Display ordinary members
    ordinaryMembersList.replaceChildren();

    ordinaryMemberCount.textContent =
        `${data.members.length} Members`;

    if (data.members.length === 0) {
        ordinaryMembersList.hidden = true;
        ordinaryMembersEmpty.hidden = false;
    } else {
        ordinaryMembersList.hidden = false;
        ordinaryMembersEmpty.hidden = true;

        data.members.forEach((member, index) => {
            ordinaryMembersList.appendChild(
                createMemberCard(member, "ordinary", index)
            );
        });
    }

    // Control registration form visibility
    const addMemberCard =
        document.querySelector(".add-member-card");

    addMemberCard.hidden = !data.isAdmin;
}

// Display the Bank Processing section
export function renderBankProcessing(data) {

    const listState =
        document.getElementById("bank-processing-list-state");

    const emptyState =
        document.getElementById("bank-processing-empty-state");

    const requestList =
        document.getElementById("bank-processing-list");

    const requestCount =
        document.getElementById("bank-processing-count");

    const requests = data.requests;

    // No requests awaiting processing
    if (requests.length === 0) {
        listState.hidden = true;
        emptyState.hidden = false;
        return;
    }

    // Show requests and hide empty state
    listState.hidden = false;
    emptyState.hidden = true;

    // Update request count
    requestCount.textContent =
        `${requests.length} Requests`;

    // Clear previous request cards
    requestList.replaceChildren();

    // Display each authorized request
    requests.forEach(request => {

        const card = document.createElement("div");
        card.className = "bank-request-card";

        // Request header
        const top = document.createElement("div");
        top.className = "bank-request-top";

        const heading = document.createElement("div");

        const label = document.createElement("span");
        label.className = "request-label";
        label.textContent = `REQUEST #${request.id}`;

        const amount = document.createElement("h2");
        amount.textContent = formatETB(request.amount);

        heading.append(label, amount);

        const status = document.createElement("span");
        status.className = "history-status authorized";
        status.textContent = "Authorized";

        top.append(heading, status);

        // Request details
        const details = document.createElement("div");
        details.className = "bank-request-details";

        const detailItems = [
            ["Requester", request.requester],
            ["Recipient", request.recipient],
            ["Approvals", `${request.approvals} of 2 Required`],
            ["Request ID", `#${request.id}`]
        ];

        detailItems.forEach(([title, value]) => {

            const item = document.createElement("div");

            const label = document.createElement("span");
            label.textContent = title;

            const text = document.createElement("strong");
            text.textContent = value;

            item.append(label, text);
            details.appendChild(item);
        });

        // Processing action
        const action = document.createElement("div");
        action.className = "bank-processing-action";

        const message = document.createElement("p");
        message.textContent = "Ready for bank processing.";

        const button = document.createElement("button");
        button.type = "button";
        button.className = "process-button";
        button.textContent = "Simulate Transfer & Record";

        // Processing permission
        button.hidden = !data.canProcess;

        button.addEventListener("click", () => {
            alert('Request #${request.id} selected for bank processing.');
        });

        action.append(message, button);

        // Assemble card
        card.append(top, details, action);
        requestList.appendChild(card);
    });
}

