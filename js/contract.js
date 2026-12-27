// KANENUS - Smart Contract Connection
const ethers = window.ethers;
const contractABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "signerA",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "signerB",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "signerC",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "_bankOperator",
				"type": "address"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "member",
				"type": "address"
			}
		],
		"name": "MemberAdded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "signer",
				"type": "address"
			}
		],
		"name": "RequestApproved",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "requester",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "RequestCreated",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "processedBy",
				"type": "address"
			}
		],
		"name": "RequestProcessed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "enum KANENUSAuthorization.Status",
				"name": "status",
				"type": "uint8"
			}
		],
		"name": "RequestStatusUpdated",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "activeRequestId",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newMember",
				"type": "address"
			}
		],
		"name": "addMember",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "admin",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			}
		],
		"name": "approveRequest",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "bankOperator",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			}
		],
		"name": "canProcessRequest",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "createRequest",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "hasApproved",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isAuthorizedSigner",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "isMember",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			}
		],
		"name": "markAsProcessed",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "members",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "processed",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "requestCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "requests",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "requester",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "recipient",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "deadline",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "approvals",
				"type": "uint256"
			},
			{
				"internalType": "enum KANENUSAuthorization.Status",
				"name": "status",
				"type": "uint8"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "requestId",
				"type": "uint256"
			}
		],
		"name": "updateExpiredStatus",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];
export { contractABI };
const contractAddress = "0xcB88d033d131ea855d76d975FF930A7EB3Bc4334";
export { contractAddress };
// Create a connection to the blockchain
// Get the Sepolia provider
export async function getProvider() {
    if (!window.ethereum) {
        throw new Error("MetaMask is not installed.");
    }

    const chainId = await window.ethereum.request({
        method: "eth_chainId"
    });

    if (chainId !== "0xaa36a7") {
        throw new Error("Please switch MetaMask to Sepolia.");
    }

    return new ethers.BrowserProvider(window.ethereum, "any");
}

// Get the connected wallet signer
export async function getSigner() {
    const provider = await getProvider();

    const accounts = await window.ethereum.request({
        method: "eth_accounts"
    });

    if (!accounts || accounts.length === 0) {
        throw new Error("Please connect your MetaMask wallet first.");
    }

    return await provider.getSigner(accounts[0]);
}
// Connect to the KANENUS smart contract
export async function getContract() {
    const signer = await getSigner();

    return new ethers.Contract(
        contractAddress,
        contractABI,
        signer
    );
}
export async function getUserRole(address) {
    const provider = await getProvider();

    const contract = new ethers.Contract(
        contractAddress,
        contractABI,
        provider
    );

    async function readWithRetry(readFunction) {
        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                return await readFunction();
            } catch (error) {
                if (attempt === 3) {
                    throw error;
                }

                await new Promise(resolve =>
                    setTimeout(resolve, 1000)
                );
            }
        }
    }

    const admin = await readWithRetry(() => contract.admin());
    const bankOperator = await readWithRetry(() => contract.bankOperator());
    const isSigner = await readWithRetry(() =>
        contract.isAuthorizedSigner(address)
    );
    const isMember = await readWithRetry(() =>
        contract.isMember(address)
    );

    if (address.toLowerCase() === admin.toLowerCase()) {
        return "Admin";
    }

    if (address.toLowerCase() === bankOperator.toLowerCase()) {
        return "Bank Operator";
    }

    if (isSigner) {
        return "Signatory";
    }

    if (isMember) {
        return "Ordinary Member";
    }

    return "Unauthorized";
}
