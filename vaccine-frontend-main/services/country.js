import country from '@/assets/contracts/CountryHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const getCountryAll = async (page, size) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getCountryAll(page, size).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getCountry = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getCountry(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const mintCountry = async (name, code, continent, isActived) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.mintCountry(name, code, continent, isActived).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const updateCountry = async (id, name, code, continent, isActived) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.updateCountry(id, name, code, continent, isActived).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const burnCountry = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.burnCountry(id).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}