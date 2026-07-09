// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import '@openzeppelin/contracts/access/Ownable.sol';

contract VaccineWithdrawal is Ownable {

    event Withdraw(uint256 id, uint256 vaccineId, uint256 inventoryId, uint256 quantity, uint256 createdAt);

    struct Withdrawal {
        uint256 id;
        uint256 vaccineId;
        uint256 inventoryId;
        uint256 quantity;
        uint256 createdAt;
    }

    Withdrawal[] public _withdrawals;
    mapping(uint256 => Withdrawal[]) public _withdrawalCount;

    uint256 private nextId = 0;

    constructor() {}

    function withdraw(uint256 vaccineId, uint256 inventoryId, uint256 quantity) public onlyOwner {
        Withdrawal memory withdrawal = Withdrawal(nextId, vaccineId, inventoryId, quantity, block.timestamp);

        _withdrawals.push(withdrawal);
        _withdrawalCount[inventoryId].push(withdrawal);

        emit Withdraw(withdrawal.id, withdrawal.vaccineId, withdrawal.inventoryId, withdrawal.quantity, block.timestamp);

        nextId++;
    }

    function getWithdrawAll(uint page, uint size, uint256 vaccineId) public virtual view returns (Withdrawal[] memory) {
        if(size > _withdrawalCount[vaccineId].length) {
            size = _withdrawalCount[vaccineId].length;
        }

        Withdrawal[] memory result = new Withdrawal[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _withdrawalCount[vaccineId][i];
        }

        return result;
    }

    function getWithdraw(uint256 id) public virtual view returns (Withdrawal memory) {
        Withdrawal storage withdrawal = _withdrawals[id];
        return withdrawal;
    }
}