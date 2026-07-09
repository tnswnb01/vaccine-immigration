// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import './VaccineInventory.sol';
import './VaccineWithdrawal.sol';

contract VaccineHelper is VaccineInventory, VaccineWithdrawal  {
    
    constructor() {}

    function getQuantityByVaccineId(uint256 vaccineId) public view returns (uint256) {
        uint256 total = 0;

        for(uint256 i=0; i < _inventoryCount[vaccineId].length; i++) {
            total += _inventoryCount[vaccineId][i].total;
        }

        for(uint256 i=0; i < _withdrawalCount[vaccineId].length; i++) {
            total -= _withdrawalCount[vaccineId][i].quantity;
        }

        if(total < 0) total = 0;

        return total;
    }
}