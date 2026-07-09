// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import '@openzeppelin/contracts/access/Ownable.sol';

contract CountryFactory is Ownable {
    event MintCountry(uint256 id, string name, string code, string continent, bool isActived, uint256 createdAt);
    event UpdateCountry(uint256 id, string name, string code, string continent, bool isActived, uint256 updatedAt);
    event BurnCountry(uint256 id, string name, string code, string continent, bool isActived, uint256 deletedAt);

    struct Country {
        uint256 id;
        string name;
        string code;
        string continent;
        bool isActived;
        uint256 createdAt;
        uint256 updatedAt;
        bool isDeleted;
    }

    Country[] public _countries;
    uint256 private nextId = 0;

    constructor() {}

    function mintCountry(string memory name, string memory code, string memory continent, bool isActived) public onlyOwner {
        Country memory country = Country(nextId, name, code, continent, isActived, block.timestamp, block.timestamp, false);
        _countries.push(country);
        
        emit MintCountry(country.id, country.name, country.code, country.continent, country.isActived, country.createdAt);
        nextId++;
    }

    function updateCountry(uint256 id, string memory name, string memory code, string memory continent, bool isActived) public onlyOwner {
        Country storage country = _countries[id];
        country.name = name;
        country.code = code;
        country.continent = continent;
        country.isActived = isActived;
        country.updatedAt = block.timestamp;

        emit MintCountry(country.id, country.name, country.code, country.continent, country.isActived, country.updatedAt);
    }

    function burnCountry(uint256 id) public onlyOwner {
        Country storage country = _countries[id];
         country.name = country.name;
        country.code = country.code;
        country.continent = country.continent;
        country.updatedAt = block.timestamp;
        country.isActived = false;
        country.isDeleted = true;

        emit BurnCountry(country.id, country.name, country.code, country.continent, country.isActived, country.updatedAt);
    }

    function getCountry(uint256 id) public virtual view returns (Country memory) {
        Country storage country = _countries[id];
        return country;
    }

    function getCountryAll(uint page, uint size) public virtual view returns (Country[] memory) {
        if(size > _countries.length) {
            size = _countries.length;
        }

        Country[] memory result = new Country[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _countries[i];
        }
        return result;
    }

    function compareStringsbyBytes(string memory s1, string memory s2) public pure returns(bool){
        return keccak256(abi.encodePacked(s1)) == keccak256(abi.encodePacked(s2));
    }
}