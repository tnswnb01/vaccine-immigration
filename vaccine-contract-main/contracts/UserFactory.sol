// SPDX-License-Identifier: KU
pragma solidity ^0.8.10;

import '@openzeppelin/contracts/access/Ownable.sol';

contract UserFactory is Ownable {
    
    event MintUser(uint256 id, string firstname, string lastname, uint256 dateOfBirth, string nationality, string[] congenitalDisease, string[] allergies, bool isActived, address wallet, uint256 createdAt);
    event UpdateUser(uint256 id, string firstname, string lastname, uint256 dateOfBirth, string nationality, string[] congenitalDisease, string[] allergies, bool isActived, uint256 updatedAt);
    event BurnUser(uint256 id, string firstname, string lastname, uint256 dateOfBirth, string nationality, string[] congenitalDisease, string[] allergies, bool isActived, uint256 deletedAt);

    struct User {
        uint256 id;
        string firstname;
        string lastname;
        uint256 dateOfBirth;
        string nationality;
        string[] congenitalDisease;
        string[] allergies;
        bool isActived;
        uint256 createdAt;
        uint256 updatedAt;
        bool isDeleted;
        address wallet;
    }

    User[] public _users;

    uint256 private nextId = 0;

    constructor() {}

    function mintUser(string memory firstname, string memory lastname, uint256 dateOfBirth, string memory nationality, string[] memory congenitalDisease, string[] memory allergies, bool isActived, address wallet) public onlyOwner {
        User memory user = User(nextId, firstname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived, block.timestamp, block.timestamp, false, wallet);
        _users.push(user);

        emit MintUser(nextId, firstname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived, wallet, block.timestamp);
        nextId++;
    }

    function getUserByWallet(address wallet) public view returns (User memory) {
        for (uint i = 0; i < _users.length; i++) {
            if (_users[i].wallet == wallet && !_users[i].isDeleted) {
                return _users[i];
            }
        }
        revert("User not found for this wallet");
    }

    function updateUser(uint256 id, string memory firstname, string memory lastname, uint256 dateOfBirth, string memory nationality, string[] memory congenitalDisease, string[] memory allergies, bool isActived) public onlyOwner {
        User storage user = _users[id];
        user.firstname = firstname;
        user.lastname = lastname;
        user.dateOfBirth = dateOfBirth;
        user.nationality = nationality;
        user.congenitalDisease = congenitalDisease;
        user.allergies = allergies;
        user.isActived = isActived;
        user.updatedAt = block.timestamp;

        emit UpdateUser(user.id, user.firstname, user.lastname, user.dateOfBirth, user.nationality, user.congenitalDisease, user.allergies, user.isActived, block.timestamp);
    }

    function burnUser(uint256 id) public onlyOwner {
        User storage user = _users[id];
        user.updatedAt = block.timestamp;
        user.isActived = false;
        user.isDeleted = true;

        emit BurnUser(user.id, user.firstname, user.lastname, user.dateOfBirth, user.nationality, user.congenitalDisease, user.allergies, user.isActived, block.timestamp);
    }

    function getUser(uint256 id) public virtual view returns (User memory) {
        User storage user = _users[id];
        return user;
    }

    function getUserAll(uint page, uint size) public virtual view returns (User[] memory) {
        if(size > _users.length) {
            size = _users.length;
        }

        User[] memory result = new User[](size);

        for(uint i = size * page - size; i < size * page; i++ ) {
            result[i] = _users[i];
        }
        return result;
    }

}