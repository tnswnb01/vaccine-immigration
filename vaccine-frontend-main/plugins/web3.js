import Web3  from "web3";

export function session() {
    return new Promise((resolve, reject) => {
        var web3
        if(window.ethereum) {
            web3 = new Web3(window.ethereum)
        }
        else if(window.web3) {
            web3 = new Web3(window.web3.currentProvider)
        }
        else {
            const provider = new Web3.providers.HttpProvider('http://127.0.0.1:8545')
            web3 = new web3(provider)
        }

        resolve(web3)
    }) 
}


export function provider() {
    return new Promise(async (resolve, reject) => {
        if(window.ethereum) {
            const web3 = new Web3(window.ethereum)
            try {
                await window.ethereum.request({ method: 'eth_requestAccounts' })
                resolve(web3)
            }
            catch(err) {
                reject(err)
            }
        }
        else if(window.web3) {
            const web3 = window.web3
            resolve(web3)
        }
        else {
            const provider = new Web3.providers.HttpProvider('http://127.0.0.1:8545')
            const web3 = new web3(provider)
            resolve(web3)
        }
    })
}