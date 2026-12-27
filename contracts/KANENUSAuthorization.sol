//SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract KANENUSAuthorization {

    // 1. Membership management
    address public admin;
    address public bankOperator;
    
    address[] public members;

    mapping(address => bool) public isMember;
    mapping(address => bool) public isAuthorizedSigner;

    // 2. Transaction request status
    enum Status {
        Pending,
        Authorized,
        Expired
    }

    // 3. Transaction request structure
    struct Request {
        uint256 id;
        address requester;
        address recipient;
        uint256 amount;
        uint256 deadline;
        uint256 approvals;
        Status status;
    }

    // 4. Request storage
    mapping(uint256 => Request) public requests;
    uint256 public requestCount;
    uint256 public activeRequestId;

    mapping(uint256 => mapping(address => bool)) public hasApproved;
    mapping(uint256 => bool) public processed;

    // 5. Blockchain activity events
    event MemberAdded(address indexed member);

    event RequestCreated(
        uint256 indexed requestId,
        address indexed requester,
        address indexed recipient,
        uint256 amount
    );

    event RequestApproved(
        uint256 indexed requestId,
        address indexed signer
    );

    event RequestStatusUpdated(
        uint256 indexed requestId,
        Status status
    );

    event RequestProcessed(
        uint256 indexed requestId,
        address indexed processedBy
    );

    // 5. Register the three authorized signatories
    constructor(
        address signerA,
        address signerB,
        address signerC,
        address _bankOperator
    ) {
        require(signerA != address(0), "Invalid signer A");
        require(signerB != address(0), "Invalid signer B");
        require(signerC != address(0), "Invalid signer C");

        require(
            signerA != signerB &&
            signerA != signerC &&
            signerB != signerC,
            "Duplicate signatory"
        );

        require(
            msg.sender == signerA ||
            msg.sender == signerB ||
            msg.sender == signerC,
            "Admin must be a signatory"
        );
        require(_bankOperator != address(0), "Invalid bank operator");
        bankOperator = _bankOperator;
        
        admin = msg.sender;

        members.push(signerA);
        members.push(signerB);
        members.push(signerC);

        isMember[signerA] = true;
        isMember[signerB] = true;
        isMember[signerC] = true;

        isAuthorizedSigner[signerA] = true;
        isAuthorizedSigner[signerB] = true;
        isAuthorizedSigner[signerC] = true;
    }

    // 6. Add ordinary members
    function addMember(address newMember) public {
        require(msg.sender == admin, "Only admin");
        require(newMember != address(0), "Invalid address");
        require(!isMember[newMember], "Already registered");

        members.push(newMember);
        isMember[newMember] = true;

        emit MemberAdded(newMember);  
    }

    // 7. Create transaction requests
    function createRequest(address recipient, uint256 amount) public {
        require(isMember[msg.sender], "Not a group member");
        require(recipient != address(0), "Invalid recipient");
        require(amount > 0, "Amount must be positive");

        // Check whether another request is still pending
        if (activeRequestId != 0) {
            Request storage activeRequest = requests[activeRequestId];

            // Reject a new request if the current one has not expired
            require(
                activeRequest.status != Status.Pending ||
                block.timestamp > activeRequest.deadline,
                "Another request is still pending"
            );

            // Mark the old request as expired if its deadline passed
            if (
                activeRequest.status == Status.Pending &&
                block.timestamp > activeRequest.deadline
            ) {
                activeRequest.status = Status.Expired;
                emit RequestStatusUpdated(activeRequestId, Status.Expired);
            }

            activeRequestId = 0;
        }

        // Create the new request
        requestCount++;

        requests[requestCount] = Request({
            id: requestCount,
            requester: msg.sender,
            recipient: recipient,
            amount: amount,
            deadline: block.timestamp + 1 days,
            approvals: 0,
            status: Status.Pending
        });

        activeRequestId = requestCount;
        emit RequestCreated(requestCount, msg.sender, recipient, amount);
    }

    // 8. Approve transaction requests
    function approveRequest(uint256 requestId) public {
        require(isAuthorizedSigner[msg.sender],"Not an authorized signer" );
        require(requestId > 0 && requestId <= requestCount,"Invalid request");

        Request storage request = requests[requestId];

        require(request.status == Status.Pending, "Request not pending");
        require(block.timestamp <= request.deadline, "Request expired");
        require(request.requester != msg.sender, "Cannot approve own request");
        require(!hasApproved[requestId][msg.sender], "Already approved");

        hasApproved[requestId][msg.sender] = true;
        request.approvals++;

        emit RequestApproved(requestId, msg.sender);

        if (request.approvals >= 2) {
            request.status = Status.Authorized;
            activeRequestId = 0;
            emit RequestStatusUpdated(requestId, Status.Authorized);
        }
    }
    // 9. Update expired requests
    function updateExpiredStatus(uint256 requestId) public {
        require(requestId > 0 && requestId <= requestCount, "Invalid request");

        Request storage request = requests[requestId];

        require(request.status == Status.Pending, "Request not pending");
        require(block.timestamp > request.deadline, "Deadline not passed");

        request.status = Status.Expired;
        emit RequestStatusUpdated(requestId, Status.Expired);

        if (activeRequestId == requestId) {
            activeRequestId = 0;
        }
    }
    // 10. Check whether a request can be processed
    function canProcessRequest(uint256 requestId) public view returns (bool) {
        if (requestId == 0 || requestId > requestCount) {
            return false;
        }
        return (
            requests[requestId].status == Status.Authorized &&
            !processed[requestId]
        );
    }
    // 11. Mark an authorized request as processed
    function markAsProcessed(uint256 requestId) public {
        require(msg.sender == bankOperator, "Only bank operator");
        require(canProcessRequest(requestId), "Request cannot be processed");
        
        processed[requestId] = true;
        emit RequestProcessed(requestId, msg.sender);
    }
}
