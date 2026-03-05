// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DeadMansSwitch {
    address public owner;
    address public beneficiary;
    uint256 public lastCheckIn;
    uint256 public interval;
    string public message;
    uint256 public balance;

    event CheckIn(address indexed owner, uint256 timestamp);
    event Deposit(address indexed sender, uint256 amount);
    event Claim(address indexed beneficiary, uint256 amount, string message);
    event BeneficiarySet(address indexed beneficiary);
    event IntervalSet(uint256 interval);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner");
        _;
    }

    modifier onlyBeneficiary() {
        require(msg.sender == beneficiary, "Only beneficiary");
        _;
    }

    constructor() {
        owner = msg.sender;
        lastCheckIn = block.timestamp;
        interval = 30 days;
    }

    function deposit() external payable {
        require(msg.value > 0, "Must send ETH");
        balance += msg.value;
        emit Deposit(msg.sender, msg.value);
    }

    function checkIn() external onlyOwner {
        lastCheckIn = block.timestamp;
        emit CheckIn(msg.sender, block.timestamp);
    }

    function setBeneficiary(address _beneficiary, string calldata _message) external onlyOwner {
        require(_beneficiary != address(0), "Invalid address");
        beneficiary = _beneficiary;
        message = _message;
        emit BeneficiarySet(_beneficiary);
    }

    function setInterval(uint256 _interval) external onlyOwner {
        require(_interval >= 1 days, "Min 1 day");
        require(_interval <= 365 days, "Max 365 days");
        interval = _interval;
        emit IntervalSet(_interval);
    }

    function canClaim() external view returns (bool) {
        if (beneficiary == address(0)) return false;
        return block.timestamp > lastCheckIn + interval;
    }

    function getRemainingTime() external view returns (uint256) {
        uint256 deadline = lastCheckIn + interval;
        if (block.timestamp >= deadline) return 0;
        return deadline - block.timestamp;
    }

    function claim() external onlyBeneficiary {
        require(block.timestamp > lastCheckIn + interval, "Not claimable yet");
        require(balance > 0, "No balance");
        
        uint256 amount = balance;
        balance = 0;
        
        (bool success, ) = payable(beneficiary).call{value: amount}("");
        require(success, "Transfer failed");
        
        emit Claim(beneficiary, amount, message);
    }

    function withdraw(uint256 amount) external onlyOwner {
        require(amount <= balance, "Insufficient balance");
        balance -= amount;
        (bool success, ) = payable(owner).call{value: amount}("");
        require(success, "Transfer failed");
    }

    receive() external payable {
        balance += msg.value;
        emit Deposit(msg.sender, msg.value);
    }
}
