// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import '@openzeppelin/contracts/access/Ownable.sol';

contract VaccineFactory is Ownable {
    event MintVaccine(uint256 id, string name, string description, string manufacturer, string slug, bool isActived, uint256 createdAt);
    event UpdateVaccine(uint256 id, string name, string description, string manufacturer, string slug, bool isActived, uint256 updatedAt);
    event BurnVaccine(uint256 id, string name, string description, string manufacturer, string slug, bool isActived, uint256 deletedAt);
    
    struct Vaccine {
        uint256 id;
        string name;
        string description;
        string manufacturer;
        string slug;
        bool isActived;
        uint256 createdAt;
        uint256 updatedAt;
        bool isDeleted;
    }

    Vaccine[] public _vaccines;

    uint256 private nextId = 0;

    constructor() {}

    function mintVaccine(string memory name, string memory description, string memory manufacturer, string memory slug, bool isActived) public onlyOwner {
        Vaccine memory vaccine = Vaccine(nextId, name, description, manufacturer, slug, isActived, block.timestamp, block.timestamp, false);
        _vaccines.push(vaccine);

        emit MintVaccine(vaccine.id, vaccine.name, vaccine.description, vaccine.manufacturer, vaccine.slug, vaccine.isActived, vaccine.createdAt);

        nextId++;
    }

    function updateVaccine(uint256 id, string memory name, string memory description, string memory manufacturer, string memory slug, bool isActived) public onlyOwner {
        Vaccine storage vaccine = _vaccines[id];
        vaccine.name = name;
        vaccine.description = description;
        vaccine.manufacturer = manufacturer;
        vaccine.slug = slug;
        vaccine.isActived = isActived;
        vaccine.updatedAt = block.timestamp;

        emit UpdateVaccine(vaccine.id, vaccine.name, vaccine.description, vaccine.manufacturer, vaccine.slug, vaccine.isActived, vaccine.updatedAt);
    }

    function burnVaccine(uint256 id) public onlyOwner {
        Vaccine storage vaccine = _vaccines[id];
        vaccine.updatedAt = block.timestamp;
        vaccine.isActived = false;
        vaccine.isDeleted = true;

        emit BurnVaccine(vaccine.id, vaccine.name, vaccine.description, vaccine.manufacturer, vaccine.slug, vaccine.isActived, vaccine.updatedAt);
    }

    function getVaccine(uint256 id) public virtual view returns (Vaccine memory) {
        Vaccine storage vaccine = _vaccines[id];
        return vaccine;
    }

    function getVaccineAll(uint page, uint size) public virtual view returns (Vaccine[] memory) {
        if(size > _vaccines.length) {
            size = _vaccines.length;
        }

        Vaccine[] memory result = new Vaccine[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _vaccines[i];
        }
        return result;
    }
}