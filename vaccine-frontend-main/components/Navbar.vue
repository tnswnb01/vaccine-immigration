<template>
    <section>
        <!-- <v-navigation-drawer v-model="drawer" app dark temporary absolute></v-navigation-drawer> -->

        <v-app-bar app color="white" class="navbar">
            <!-- <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon> -->

            <Logo :width="147" :height="47" full/>
            <v-spacer></v-spacer>

            <v-tabs centered>
                <v-tab to="/">Immigration</v-tab>
                <v-tab  to="/users">Users</v-tab>
                <v-tab  to="/vaccines">Vaccines</v-tab>
                <v-tab  to="/countries">Countries</v-tab>
                <!-- <template>
                    <div class="search-menu">
                        <v-btn icon :ripple="false" color="navlink" class="search-btn" @click=";(dialogs.search = true)">
                            <v-icon color="navlink">mdi-magnify</v-icon>
                        </v-btn>
                    </div>
                </template> -->
            </v-tabs>

            <v-spacer></v-spacer>

            <!-- <v-btn :ripple="false" x-large color="primary" tile class="mx-2">
                <v-icon size="28" left>mdi-needle</v-icon>
                Get Vaccine
            </v-btn> -->

            <v-btn :ripple="false" x-large color="primary" tile class="mx-2 btn" to="/immigration">
                <v-icon size="28" left>mdi-passport</v-icon>
                Immigration 
            </v-btn>

            <v-btn :ripple="false" x-large color="success" tile class="mx-2 btn" @click="onConnect()" v-if="!account">
                <v-icon size="28" left>mdi-login-variant</v-icon>
                Connect
            </v-btn>

            <v-btn :ripple="false" x-large color="secondary" tile class="mx-2 btn" :to="`/users/${myUserId}`" v-if="account && myUserId">
                <v-icon size="28" left>mdi-card-account-details</v-icon>
                My Passport
            </v-btn>

        </v-app-bar>


        <component
			v-bind:is="components.search"
			v-model="dialogs.search"
			@close="onClose()"
			v-if="dialogs.search"
		></component>
    </section>
</template>

<script>
import { session , provider} from '@/plugins/web3'
import rpc from '@/services/rpc'

export default {
    data() {
        return {
            drawer: false,
            dialogs: {
				search: false,
			},
            components: {
				search: () => import('./Modal/SearchModal.vue'),
			},
            account: null,
            web3: null,
            myUserId: null,
        }
    },

    mounted() {
        this.drawer = false

        this.onSession()
    },

    methods: {
        async onConnect() {
           try {
                const web3 = await provider()
                const accounts = await web3.eth.getAccounts()
                if(accounts.length > 0) {
                    this.account = accounts[0]
                    const messageHash = web3.utils.sha3('KU')
                    const signature = await web3.eth.personal.sign(messageHash, accounts[0])
                    this.$store.commit('wallet/setAccount', this.account)
                    this.getMyUser()
                }
           }
           catch(err) {
               console.log(err)
           }
        },
        async onSession() {
            const web3 = await session()
            const accounts = await web3.eth.getAccounts()
            if(accounts.length > 0) {
                this.account = accounts[0]
                this.$store.commit('wallet/setAccount', this.account)
                this.getMyUser()
            }
        },

        async getMyUser() {
            this.myUserId = null

            try {
                const result = await rpc.getUserByWallet(this.account)
                if(result) {
                    this.myUserId = result.id
                }
            }
            catch(err) {
                this.myUserId = null
            }
        },

        async onClose() {
			this.dialogs.search = false
		}
    }
}
</script>
