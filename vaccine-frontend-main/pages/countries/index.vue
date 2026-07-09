<template>
    <section class="mt-50">
        <cover doctors header="Countries" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="vaccines-page">
                <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-plus</v-icon>
                        Create a new
                    </v-btn>
                </div>

                <section v-if="data.length > 0">
                    <v-simple-table class="my-12 data-table">
                        <template v-slot:default>
                            <thead>
                                <tr>
                                    <th class="text-left">Picture</th>
                                    <th class="text-left">Name</th>
                                    <th class="text-left">Code</th>
                                    <th class="text-left">Continent</th>
                                    <th class="text-left">Updated At</th>
                                    <th class="text-left"></th>
                                </tr>
                            </thead>
                            <tbody v-if="data.length > 0">
                                <tr v-for="item in data" :key="item.id">
                                    <th>
                                        <v-img max-width="40" tile :src="require(`@/assets/img/country/${item.code.toUpperCase()}.png`)" @error="onIngError(item.code)" :ref="`img-${item.code}`" v-if="item.code"></v-img>
                                        <v-img max-width="40" tile :src="require('@/assets/img/no-img.png')" v-else></v-img>
                                    </th>
                                    <td>
                                       <router-link :to="`${segment}/${item.id}`">{{ `${item.name}` }}</router-link>
                                    </td>
                                    <td>{{ item.code | uppercase }}</td>
                                    <td>{{ item.continent }}</td>
                                    <td>{{ (item.updatedAt * 1) | date('DD/MM/YYYY HH:mm') }}</td>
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

                    <!-- <v-pagination
                        v-model="paginator.page"
                        class="paginator"
                        :length="5"
                        :total-visible="7"
                        v-if="paginator && data.length > 0"
                        @input="onPaging"
                    ></v-pagination> -->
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
            @success="getCountryAll()"
		></component>
        
        <component
			v-bind:is="components.update"
			v-model="dialogs.update"
            :data="itemData"
            v-if="dialogs.update & itemData != []"
			@close="onClose()"
            @success="getCountryAll()"
		></component>

        <component
			v-bind:is="components.delete"
			v-model="dialogs.delete"
            :data="itemData"
            v-if="dialogs.delete & itemData != []"
			@close="onClose()"
            @success="getCountryAll()"
		></component>
    </section>
</template>

<script>
import { mapGetters } from 'vuex'
import rpc from '@/services/rpc'
import { PaginatorModel } from '@/models/paginator'
import * as _ from "lodash";
import CONFIG from '@/config/contract'

export default {
    data() {
        return {
            breadcrumb: [
                { name: 'Home', link: '/' },
                { name: 'Countries', link: null }
            ],
            paginator: new PaginatorModel(),
            data: [],
            itemData: null,
            segment: '/countries',
            dialogs: {
				create: false,
                update: false,
                delete: false,
			},
            components: {
				create: () => import('./templates/create.vue'),
                update: () => import('./templates/update.vue'),
                delete: () => import('./templates/delete.vue'),
			}
        }
    },

    computed: {
        ...mapGetters('wallet', ['account'])
    },

    watch: {
		$route() {
            this.validateOwner()

			this.getCountryAll()
		}
	},


    mounted() {
        this.validateOwner()

        this.getCountryAll()
    },

    methods: {
        async getCountryAll() {
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getCountryAll(this.paginator.page, this.paginator.size)
                this.data = result
            }
            catch(err) {
                this.data = []
                console.error(err)
            }
        },

        onPaging: _.debounce(function (page) {
            var route = {
				path: this.segment,
				query: {
					page: page,
					size: this.paginator.size,
				}
			}
			this.$router.push(route)
        }, 300),

        async onClose() {
			this.dialogs.create = false
            this.dialogs.update = false
            this.dialogs.delete = false

            this.itemData = null
		},

        onIngError(code) {
            this.$refs[`img-${code}`].src = require('@/assets/img/no-img.png');
        },

        validateOwner() {
            if(CONFIG.OWNERS.map(o => o.toLowerCase()).indexOf((this.account || '').toLowerCase()) < 0) {
                this.$root.$emit('ALERT_EVENT', 'You are not allowed here')
                this.$router.push('/')
            }
        }
    }
}
</script>