<template>
    <section class="mt-50">
        <cover doctors header="Vaccines" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="vaccines-page">
                <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-plus</v-icon>
                        Create Inventory
                    </v-btn>
                </div>

                <section class="my-5" v-if="data != null">
                    <div class="data-content py-9">
                        <h1 class="heading">{{ data.name }}</h1>
                        <div class="manufacturer">
                            <label>Manufacturer:</label> {{ data.manufacturer }}
                        </div>

                        <div class="description">
                            {{ data.description }}
                        </div>
                    </div>

                    <div class="inventory-content py-9">
                        <h1 class="heading">Inventory</h1>
                        
                        <v-simple-table class="my-9 data-table">
                            <template v-slot:default>
                                <thead>
                                    <tr>
                                        <th class="text-left">Lot Number</th>
                                        <th class="text-left">Vendor</th>
                                        <th class="text-left">Total</th>
                                        <!-- <th class="text-left">Remaining</th> -->
                                        <th class="text-left">Updated At</th>
                                        <th width="10%"></th>
                                        <th class="text-left"></th>
                                    </tr>
                                </thead>
                                <tbody v-if="inventories.length > 0">
                                    <tr v-for="item in inventories" :key="item.id">
                                        <td>
                                            {{ item.lotNumber }}
                                        </td>
                                        <td>{{ item.vendor }}</td>
                                        <td>{{ item.total }}</td>
                                        <!-- <td>{{ item.remaining }}</td> -->
                                        <td>{{ (item.updatedAt * 1) | date('DD/MM/YYYY HH:mm') }}</td>
                                        <td>
                                            <v-btn :ripple="false" color="primary" tile class="btn ml-3" @click=";(dialogs.withdraw = true), (itemData = item)">
                                                <v-icon size="24" left>mdi-needle</v-icon>
                                                Withdraw
                                            </v-btn>
                                        </td>
                                        <td>
                                            <v-menu offset-y min-width="120px">
                                                <template v-slot:activator="{ on, attrs }">
                                                    <v-btn icon :ripple="false" v-bind="attrs" v-on="on">
                                                        <v-icon>mdi-dots-horizontal</v-icon>
                                                    </v-btn>
                                                </template>
                                                <v-list tile class="menu-list" dense>
                                                    <v-list-item @click=";(dialogs.update = true), (itemData = item)">Update</v-list-item>
                                                    <v-list-item @click=";(dialogs.delete = true), (itemData = item)">Delete</v-list-item>
                                                </v-list>
                                            </v-menu>
                                        </td>
                                    </tr>
                                </tbody>
                                <tbody v-else>
                                    <tr>
                                        <td colspan="10" class="text-center">No available data</td>
                                    </tr>
                                </tbody>
                            </template>
                        </v-simple-table>
                    </div>

                    <div class="withdrawal-content py-9">
                        <h1 class="heading">Withdrawal</h1>
                        
                        <v-simple-table class="my-9 data-table">
                            <template v-slot:default>
                                <thead>
                                    <tr>
                                        <th class="text-left">ID</th>
                                        <th class="text-left">Quantity</th>
                                        <th class="text-left">Updated At</th>
                                    </tr>
                                </thead>
                                <tbody v-if="withdrawals.length > 0">
                                    <tr v-for="item in withdrawals" :key="item.id">
                                        <td>{{ `#${item.id}` }}</td>
                                        <td>{{ item.quantity }}</td>
                                        <td>{{ (item.createdAt * 1) | date('DD/MM/YYYY HH:mm') }}</td>
                                    </tr>
                                </tbody>
                                <tbody v-else>
                                    <tr>
                                        <td colspan="10" class="text-center">No available data</td>
                                    </tr>
                                </tbody>
                            </template>
                        </v-simple-table>
                    </div>

                </section>
                <section v-else>
                    <p class="no-data my-12">
                        No data available
                    </p>
                </section>

            </v-container>
        </section>

        <component
			v-bind:is="components.create"
			v-model="dialogs.create"
            v-if="dialogs.create"
			@close="onClose()"
            @success="getVaccineInventory()"
		></component>

        <component
			v-bind:is="components.update"
			v-model="dialogs.update"
            :data="itemData"
            v-if="dialogs.update & itemData != []"
			@close="onClose()"
            @success="getVaccineInventory()"
		></component>

        <component
			v-bind:is="components.delete"
			v-model="dialogs.delete"
            :data="itemData"
            v-if="dialogs.delete & itemData != []"
			@close="onClose()"
            @success="getVaccineInventory()"
		></component>

        <component
			v-bind:is="components.withdraw"
			v-model="dialogs.withdraw"
            :data="itemData"
            v-if="dialogs.withdraw & itemData != []"
			@close="onClose()"
            @success="getWithdrawAll()"
		></component>

    </section>
</template>

<script>
import rpc from '@/services/rpc'
import { PaginatorModel } from '@/models/paginator'
import * as _ from "lodash";
import { VaccineModel } from '~/models/vaccine';

export default {
    data() {
        return {
            breadcrumb: [
                { name: 'Home', link: '/' },
                { name: 'Vaccines', link: null }
            ],
            paginator: new PaginatorModel(),
            data: new VaccineModel(),
            inventories: [],
            withdrawals: [],
            itemData: null,
            segment: '/vaccines',
            dialogs: {
				create: false,
                update: false,
                delete: false,
                withdraw: false,
			},
            components: {
				create: () => import('./templates/inventory/create.vue'),
                update: () => import('./templates/inventory/update.vue'),
                delete: () => import('./templates/inventory/delete.vue'),
                withdraw: () => import('./templates/inventory/withdraw.vue')
			},
            id: null,
        }
    },

    watch: {
		$route() {
			this.getVaccine()
            this.getWithdrawAll()
		}
	},


    mounted() {
        this.id = this.$root.$route.params.id

        this.getVaccine()
        this.getVaccineInventory()
        this.getWithdrawAll()
    },

    methods: {
        async getVaccine() {
            try{
                const result = await rpc.getVaccine(this.id)
                Object.assign(this.data, result)
            }
            catch(err) {
                this.data = null
                console.error(err)
            }
        },

        async getVaccineInventory() {
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getInventoryByVaccineId(this.paginator.page, this.paginator.size, this.id)
                this.inventories = result
            }
            catch(err) {
                this.inventories = []
                console.error(err)
            }  
        },

            async getWithdrawAll() {
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getWithdrawAll(this.paginator.page, this.paginator.size, this.id)
                this.withdrawals = result
            }
            catch(err) {
                this.withdrawals = []
                console.error(err)
            }
        },

        async onClose() {
            this.dialogs.create = false
            this.dialogs.update = false
            this.dialogs.delete = false
            this.dialogs.withdraw = false

            this.itemData = null
		}
    }
}
</script>