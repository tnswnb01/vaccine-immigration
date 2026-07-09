import vaccine from '@/assets/contracts/VaccineHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const getVaccineAll = async (page, size) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getVaccineAll(page, size).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getVaccine = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.getVaccine(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const mintVaccine = async (name, description, manufacturer, slug, isActived) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.mintVaccine(name, description, manufacturer, slug, isActived).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const updateVaccine = async (id, name, description, manufacturer, slug, isActived) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.updateVaccine(id, name, description, manufacturer, slug, isActived).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const burnVaccine = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(vaccine.abi, CONTRACTS.VACCINE_ADDRESS)
        const response = await contract.methods.burnVaccine(id).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}