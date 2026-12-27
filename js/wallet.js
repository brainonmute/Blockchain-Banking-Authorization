export async function connectWallet() {
    if (!window.ethereum) {
        throw new Error("MetaMask is not installed.");
    }

    const accounts = await window.ethereum.request({
        method: "eth_requestAccounts"
    });

    if (accounts.length === 0) {
        throw new Error("No wallet account was selected.");
    }

    return accounts[0];
}
export async function checkNetwork() {
    const chainId = await window.ethereum.request({
        method: "eth_chainId"
    });
    console.log("Network detected by KANENUS:", chainId);

    if (chainId !== "0xaa36a7") {
        throw new Error("Please switch MetaMask to the Sepolia network.");
    }

    return true;
}
