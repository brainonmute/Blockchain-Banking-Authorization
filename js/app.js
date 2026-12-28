
// KANENUS - Main Application

import {
    getUserRole,
    getProvider,
    getContract,
    contractABI,
    contractAddress
} from "./contract.js";

import { connectWallet, checkNetwork } from "./wallet.js";
import "./navigation.js";

import {
    renderDashboard,
    renderApprovals,
    renderHistory,
    renderMembers,
    renderBankProcessing
} from "./ui.js";

// ==============================
// DASHBOARD (Temporary Data)
// ==============================

const dashboardData = {
    balance: 150000,

    requests: [
        {
            id: 3,
            amount: 25000,
            recipient: "0x93B...D410",
            status: "Pending"
        },
        {
            id: 2,
            amount: 12000,
            recipient: "0x36E...C805",
            status: "Authorized"
        },
        {
            id: 1,
            amount: 8000,
            recipient: "0x52A...F721",
            status: "Expired"
        }
    ]
};

renderDashboard(dashboardData);


// ==============================
// APPROVALS (BLOCKCHAIN DATA)
// ==============================

async function loadApprovals() {
    try {
        const provider = await getProvider();

        const contract = new window.ethers.Contract(
            contractAddress,
            contractABI,
            provider
        );

        const activeId = Number(
            await contract.activeRequestId()
        );

        if (activeId === 0) {
            renderApprovals({
                request: null,
                canApprove: false
            });
            return;
        }

        const request = await contract.requests(activeId);

        const signer = await provider.getSigner();
        const account = await signer.getAddress();

        console.log("Account used for approval check:", account);

        const statusNames = [
            "Pending",
            "Authorized",
            "Expired"
        ];

        const status = statusNames[Number(request.status)];

        let canApprove = false;

        if (account && status === "Pending") {
            const isSigner = await contract.isAuthorizedSigner(account);

            const alreadyApproved = await contract.hasApproved(
                activeId,
                account
            );

            const isRequester =
                account.toLowerCase() === request.requester.toLowerCase();

            canApprove =
                isSigner &&
                !alreadyApproved &&
                !isRequester;
        }

        renderApprovals({
            canApprove,
            request: {
                id: Number(request.id),
                amount: Number(request.amount),
                requester: request.requester,
                recipient: request.recipient,
                status,
                approvals: Number(request.approvals)
            }
        });

        console.log("Blockchain Approval Data:", {
            id: Number(request.id),
            amount: Number(request.amount),
            approvals: Number(request.approvals),
            status,
            canApprove
        });

    } catch (error) {
        console.error("Approval loading failed:", error);
        alert("Unable to load approval data: " + error.message);
    }
}

// Display real Approval information
//loadApprovals();

const approveButton = document.getElementById("approve-request-button");

approveButton.addEventListener("click", async () => {
    try {
        approveButton.disabled = true;
        approveButton.textContent = "Waiting for confirmation...";

        const contract = await getContract();

        const activeId = Number(
            await contract.activeRequestId()
        );

        if (activeId === 0) {
            throw new Error("There is no active request.");
        }

        const transaction = await contract.approveRequest(activeId);

        console.log("Approval transaction:", transaction.hash);

        await transaction.wait();

        alert("Request approved successfully!");

        await loadApprovals();

    } catch (error) {
        console.error("Approval failed:", error);

        alert(error.reason || error.message || "Approval failed.");

    } finally {
        approveButton.disabled = false;
        approveButton.textContent = "Approve Request";
    }
});

// ==============================
// TRANSACTION HISTORY (BLOCKCHAIN)
// ==============================

async function loadHistory() {
    try {
        const provider = await getProvider();

        const contract = new window.ethers.Contract(
            contractAddress,
            contractABI,
            provider
        );

        const totalRequests = Number(
            await contract.requestCount()
        );

        const requests = [];

        const statusNames = [
            "Pending",
            "Authorized",
            "Expired"
        ];

        for (let id = 1; id <= totalRequests; id++) {
            const request = await contract.requests(id);
            const isProcessed = await contract.processed(id);

            requests.push({
                id: Number(request.id),
                amount: Number(request.amount),
                requester: request.requester,
                recipient: request.recipient,
                status: statusNames[Number(request.status)],
                processed: isProcessed
            });
        }

        renderHistory({ requests });

        console.log("Blockchain History loaded:", requests);

    } catch (error) {
        console.error("History loading failed:", error);
        alert("Unable to load blockchain history: " + error.message);
    }
}

//loadHistory();

// ==============================
// GROUP MEMBERS (Temporary Data)
// ==============================

const membersData = {
    isAdmin: true,

    signatories: [
        {
            name: "Signatory 1",
            address: "0x71C...A82F"
        },
        {
            name: "Signatory 2",
            address: "0x93B...C805"
        },
        {
            name: "Signatory 3",
            address: "0x52A...F721"
        }
    ],

    members: [
        {
            name: "Member 1",
            address: "0x84D...B219"
        },
        {
            name: "Member 2",
            address: "0x36E...C805"
        }
    ]
};

renderMembers(membersData);

// ==============================
// BANK PROCESSING (Temporary Data)
// ==============================

const bankProcessingData = {
    canProcess: true,

    requests: [
        {
            id: 3,
            amount: 25000,
            requester: "0x71C...A82F",
            recipient: "0x93B...D410",
            approvals: 2
        },
        {
            id: 2,
            amount: 12000,
            requester: "0x84D...B219",
            recipient: "0x36E...C805",
            approvals: 2
        }
    ]
};

renderBankProcessing(bankProcessingData);


// ==============================
// LOGIN, WALLET CONNECTION & DEMO MODE
// ==============================

const connectWalletButton = document.getElementById("connect-wallet-btn");
const loginScreen = document.getElementById("login-screen");
const appScreen = document.getElementById("app-screen");

function openDashboard(account, role, mode) {
    loginScreen.hidden = true;
    appScreen.hidden = false;

    document.getElementById("user-wallet").textContent =
        account || "Demo Account";

    document.getElementById("user-role").textContent = role;

    console.log("Login mode:", mode);
}

function startDemoMode() {
    openDashboard("Demo Wallet", "Demo User", "Demo");

    // Display sample approval information
    renderApprovals({
        canApprove: true,
        request: {
            id: 3,
            amount: 25000,
            requester: "0x71C...A82F",
            recipient: "0x93B...D410",
            status: "Pending",
            approvals: 1
        }
    });

    // Display sample transaction history
    renderHistory({
        requests: [
            {
                id: 3,
                amount: 25000,
                requester: "0x71C...A82F",
                recipient: "0x93B...D410",
                status: "Pending",
                processed: false
            },
            {
                id: 2,
                amount: 12000,
                requester: "0x84D...B219",
                recipient: "0x36E...C805",
                status: "Authorized",
                processed: false
            }
        ]
    });
}


connectWalletButton.addEventListener("click", async () => {
    try {
        connectWalletButton.disabled = true;
        connectWalletButton.textContent = "Waiting for Wallet...";

        // Wait maximum 60 seconds for MetaMask
        const account = await Promise.race([
            connectWallet(),
            new Promise((_, reject) =>
                setTimeout(() => {
                    reject(new Error("Wallet connection timed out after 60 seconds."));
                }, 60000)
            )
        ]);

        // Check Sepolia network
        await checkNetwork();

        // Identify user's role
        const role = await getUserRole(account);

        // Open Blockchain Dashboard
        openDashboard(account, role, "Blockchain");

        await loadApprovals();
        await loadHistory();

    } catch (error) {
        console.error("Opening Demo Mode:", error);
        alert("LOgin failed:"+error.message);

        // Automatically open Demo Mode
        startDemoMode();

    } finally {
        connectWalletButton.disabled = false;
        connectWalletButton.textContent = "Connect Wallet";
    }
});
// ==============================
// LOGOUT & DISCONNECT WALLET
// ==============================

document.getElementById("logout-btn").addEventListener("click", async () => {

    try {
        if (window.ethereum) {
            await window.ethereum.request({
                method: "wallet_revokePermissions",
                params: [
                    { eth_accounts: {} }
                ]
            });

            console.log("MetaMask disconnected from KANENUS.");
        }

    } catch (error) {
        console.warn("Could not revoke MetaMask permission:", error);
    }

    // Return to login page
    appScreen.hidden = true;
    loginScreen.hidden = false;

    document.getElementById("user-wallet").textContent = "";
    document.getElementById("user-role").textContent = "";

    connectWalletButton.textContent = "Connect Wallet";

    console.log("User logged out.");
});
