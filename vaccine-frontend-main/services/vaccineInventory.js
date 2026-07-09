import vaccine from '@/assets/contracts/VaccineHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const mintInventory = async (vaccineId, lotNumber, vendor, total) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.mintInventory(vaccineId, lotNumber, vendor, total).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const updateInventory = async (id, vaccineId, lotNumber, vendor, total) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.updateInventory(id, vaccineId, lotNumber, vendor, total).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const burnIntentory = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.burnIntentory(id).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getInventory = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getInventory(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getInventoryAll = async (page, size) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getInventoryAll(page, size).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getInventoryByVaccineId = async (page, size, vaccineId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getInventoryByVaccineId(page, size, vaccineId).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}