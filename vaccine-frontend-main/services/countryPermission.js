import country from '@/assets/contracts/CountryHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const mintPermission = async (countryId, vaccineId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.mintPermission(countryId, vaccineId).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const updatePermission = async (id, countryId, vaccineId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.updatePermission(id, countryId, vaccineId).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const burnPermission = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.VACCINECOUNTRY_ADDRESS_ADDRESS)
        const response = await contract.methods.burnPermission(id).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getPermission = async (id) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getPermission(id).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getPermissionAll = async (page, size) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getPermissionAll(page, size).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getPermissionByCountryId = async (page, size, countryId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getPermissionByCountryId(page, size, countryId).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getPermissionByCountryCode = async (countryCode) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.getPermissionByCountryCode(countryCode).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const checkPermissionByVaccineId = async (countryId, vaccineId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(country.abi, CONTRACTS.COUNTRY_ADDRESS)
        const response = await contract.methods.checkPermissionByVaccineId(countryId, vaccineId).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}