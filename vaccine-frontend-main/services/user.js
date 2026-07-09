import user from '@/assets/contracts/UserHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const getUserAll = async (page, size) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.getUserAll(page, size).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getUser = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.getUser(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getUserByWallet = async (wallet) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.getUserByWallet(wallet).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const mintUser = async (fristname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived, wallet) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.mintUser(fristname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived, wallet).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const updateUser = async (id, fristname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.updateUser(id, fristname, lastname, dateOfBirth, nationality, congenitalDisease, allergies, isActived).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const burnUser = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.burnUser(id).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}