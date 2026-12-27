KANENUS – Blockchain-Based Group Transaction Authorization

Project Overview

KANENUS is a blockchain-based prototype designed to improve how group bank accounts authorize transactions.

In many group accounts, multiple signatories must participate in approving withdrawals or transfers. Coordinating these approvals can be difficult, especially when signatories are not physically together.

KANENUS demonstrates how blockchain smart contracts can make this process more transparent, accessible, and accountable.

The Proposed Solution

KANENUS uses a smart contract to manage transaction requests and approvals.

The bank remains responsible for holding the money and executing the actual transfer. The blockchain is used to record transaction requests and enforce the required authorization.

Main Features

- Transaction Requests: Members can submit transaction requests.
- Multiple Approvals: At least two of the three authorized signatories must approve a request.
- Role-Based Access: Different permissions are assigned to ordinary members, signatories, the administrator, and the bank operator.
- Transaction History: Members can view recorded transaction requests and their statuses.
- Member Registration: The administrator can register new members.
- Bank Processing: The prototype includes a bank-processing stage for authorized transactions.
- Request Expiration: Pending requests expire after their deadline.

Technologies Used

- Solidity – Smart contract development
- Remix IDE – Smart contract compilation and deployment
- JavaScript – Application functionality
- HTML and CSS – User interface
- Ethers.js – Blockchain interaction
- MetaMask – Wallet connection
- Ethereum Sepolia – Test network

Project Status

KANENUS is currently a prototype under development.

The smart contract and application demonstrate the proposed authorization process using test-network functionality. The bank-processing component is a simulation and is not connected to Awash Bank or any real banking system.

Some frontend and blockchain integration features are still being tested and improved.

Future Improvements

- Complete and test all frontend-to-blockchain interactions.
- Improve the bank-processing simulation.
- Add a real banking integration in a future implementation, subject to bank approval and security requirements.
- Improve application usability and security.

Important Notice

This project is an educational prototype. It does not hold real funds, execute real bank transfers, or replace existing banking systems.
