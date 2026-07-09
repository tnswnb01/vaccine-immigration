export const state = () => ({
    account: null,
})

export const getters = {
    account(state) {
        return state.account
    },
}

export const mutations = {
    setAccount(state, data) {
        state.account = data
    },
}