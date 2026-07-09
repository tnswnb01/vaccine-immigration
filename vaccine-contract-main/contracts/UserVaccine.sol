// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import './UserFactory.sol';

contract UserVaccine is UserFactory {

    event Inject(uint256 id, uint256 userId, uint256 vaccineId, uint256 withdrawalId, string organization, uint256 createdAt); 

    struct UserVaccineModel {
        uint256 id;
        uint256 userId;
        uint256 vaccineId;
        uint256 withdrawalId;
        string organization;
        uint256 createdAt;
    }

    UserVaccineModel[] public _userVaccines;
    mapping(uint256 => UserVaccineModel[]) public _userVaccineCount;

    uint256 private nextId = 0;

    constructor() {}

    function inject(uint256 userId, uint256 vaccineId, uint256 withdrawalId, string memory organization, uint256 createdAt) public onlyOwner {
        UserVaccineModel memory userVaccine = UserVaccineModel(nextId, userId, vaccineId, withdrawalId, organization, createdAt);
        
        _userVaccines.push(userVaccine);
        _userVaccineCount[userId].push(userVaccine);

        emit Inject(userVaccine.id, userVaccine.userId, userVaccine.vaccineId, userVaccine.withdrawalId, userVaccine.organization, userVaccine.createdAt);

        nextId++;
    }

    function getVaccineByUserId(uint page, uint size, uint256 userId) public view returns (UserVaccineModel[] memory) {
        if(size > _userVaccineCount[userId].length) {
            size = _userVaccineCount[userId].length;
        }

        UserVaccineModel[] memory result = new UserVaccineModel[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _userVaccineCount[userId][i];
        }

        return result;
    }
    
}