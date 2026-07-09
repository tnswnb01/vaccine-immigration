// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import './VaccineFactory.sol';

contract VaccineInventory is VaccineFactory {

    struct Inventory {
        uint256 id;
        uint256 vaccineId;
        string lotNumber;
        string vendor;
        uint256 total;
        uint256 remaining;
        uint256 createdAt;
        uint256 updatedAt;
        bool isDeleted;
    }

    Inventory[] public _inventories;
    mapping(uint256 => Inventory[]) public _inventoryCount;

    uint256 private nextId = 0;

    event MintInventory(uint256 id, uint256 vaccineId, string lotNumber, string vendor, uint256 total, uint256 remaining, uint256 createdAt);
    event UpdateInventory(uint256 id, uint256 vaccineId, string lotNumber, string vendor, uint256 total, uint256 remaining, uint256 updatedAt);
    event BurnInventory(uint256 id, uint256 vaccineId, string lotNumber, string vendor, uint256 total, uint256 remaining, uint256 deletedAt);

    constructor() {}

    function mintInventory(uint256 vaccineId, string memory lotNumber, string memory vendor, uint256 total) public onlyOwner {
        Inventory memory inventory = Inventory(nextId, vaccineId, lotNumber, vendor, total, total, block.timestamp, block.timestamp, false);
        _inventories.push(inventory);
        _inventoryCount[vaccineId].push(inventory);

        emit MintInventory(inventory.id, inventory.vaccineId, inventory.lotNumber, inventory.vendor, inventory.total, inventory.total, inventory.createdAt);

        nextId++;
    }

    function updateInventory(uint256 id, uint256 vaccineId, string memory lotNumber, string memory vendor, uint256 total) public onlyOwner {
        Inventory storage inventory = _inventories[id];
        inventory.vaccineId = vaccineId;
        inventory.lotNumber = lotNumber;
        inventory.vendor = vendor;
        inventory.total = total;
        inventory.updatedAt = block.timestamp;

        emit UpdateInventory(inventory.id, inventory.vaccineId, inventory.lotNumber, inventory.vendor, inventory.total, inventory.total, inventory.updatedAt);
    }

    function burnIntentory(uint256 id) public onlyOwner {
        Inventory storage inventory = _inventories[id];
        inventory.updatedAt = block.timestamp;
        inventory.isDeleted = true;

        emit BurnInventory(inventory.id, inventory.vaccineId, inventory.lotNumber, inventory.vendor, inventory.total, inventory.total, inventory.updatedAt);
    }

    function getInventory(uint256 id) public virtual view returns (Inventory memory) {
        Inventory storage inventory = _inventories[id];
        return inventory;
    }

    function getInventoryAll(uint page, uint size) public virtual view returns (Inventory[] memory) {
        if(size > _inventories.length) {
            size = _inventories.length;
        }

        Inventory[] memory result = new Inventory[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _inventories[i];
        }

        return result;
    }

    function getInventoryByVaccineId(uint page, uint size, uint256 vaccineId) public view returns (Inventory[] memory) {
        if(size > _inventoryCount[vaccineId].length) {
            size = _inventoryCount[vaccineId].length;
        }

        Inventory[] memory result = new Inventory[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _inventoryCount[vaccineId][i];
        }

        return result;
    }
}