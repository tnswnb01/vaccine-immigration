import vaccine from '@/assets/contracts/VaccineHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const withdraw = async (vaccineId, inventoryId, quantity) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.withdraw(vaccineId, inventoryId, quantity).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getWithdrawAll = async (page, size, vaccineId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getWithdrawAll(page, size, vaccineId).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getWithdraw = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getWithdraw(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const withdrawInventory = async (vaccineId, inventoryId, quantity) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.withdrawInventory(vaccineId, inventoryId, quantity).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}