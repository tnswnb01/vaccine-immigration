import user from '@/assets/contracts/UserHelper'
import CONTRACTS from '@/config/contract'
import { session } from '@/plugins/web3'

export const inject = async (userId, vaccineId, withdrawalId, organization, createdAt) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.inject(userId, vaccineId, withdrawalId, organization, createdAt).send({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}

export const getVaccineByUserId = async (page, size, userId) => {
    try {
        const connect = await session()
        const contract = new connect.eth.Contract(user.abi, CONTRACTS.USER_ADDRESS)
        const response = await contract.methods.getVaccineByUserId(page, size, userId).call({ from: ethereum.selectedAddress, gas: 3000000 })
        return response
    }
    catch(err) {
        console.log(err)
        return null
    }
}
