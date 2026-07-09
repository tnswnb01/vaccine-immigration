<template>
    <section class="mt-50">
        <cover doctors header="Users" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="users-page">
                <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-plus</v-icon>
                        Create a new
                    </v-btn>
                    <v-spacer></v-spacer>
                    <div style="width: 250px">
                        <v-text-field
                            v-model="search"
                            hide-details
                            class="form-input"
                            autocomplete="off"
                            color="navlink"
                            outlined
                            flat
                            dense
                            placeholder="Search user"
                            label="Search"
                            height="44px"
                            @keyup="onSearch()"
                        >
                        </v-text-field>
                    </div>
                </div>

                <section v-if="data.length > 0">
                    <v-simple-table class="my-12 data-table">
                        <template v-slot:default>
                            <thead>
                                <tr>
                                    <th class="text-left">Name</th>
                                    <th class="text-left">Date of Birth</th>
                                    <th class="text-left">Nationality</th>
                                    <th class="text-left">Updated At</th>
                                    <th class="text-left"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in data" :key="item.id">
                                    <td>
                                        <router-link :to="`${segment}/${item.id}`">{{ `${item.firstname} ${item.lastname}` }}</router-link>
                                    </td>
                                    <td>{{ (item.dateOfBirth * 1) | date('DD/MM/YYYY') }}</td>
                                    <td>{{ item.nationality }}</td>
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
            @success="getUserAll()"
		></component>
        
        <component
			v-bind:is="components.update"
			v-model="dialogs.update"
            :data="itemData"
            v-if="dialogs.update & itemData != []"
			@close="onClose()"
            @success="getUserAll()"
		></component>

        <component
			v-bind:is="components.delete"
			v-model="dialogs.delete"
            :data="itemData"
            v-if="dialogs.delete & itemData != []"
			@close="onClose()"
            @success="getUserAll()"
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
                { name: 'Users', link: null }
            ],
            paginator: new PaginatorModel(),
            data: [],
            itemData: null,
            segment: '/users',
            dialogs: {
				create: false,
                update: false,
                delete: false,
			},
            components: {
				create: () => import('./templates/create.vue'),
                update: () => import('./templates/update.vue'),
                delete: () => import('./templates/delete.vue'),
			},
            search: null,
            dataTemp: [],
        }
    },

    computed: {
        ...mapGetters('wallet', ['account'])
    },

    watch: {
		$route() {
            this.validateOwner()

			this.getUserAll()
		}
	},


    mounted() {
        this.validateOwner()

        this.getUserAll()
    },

    methods: {
        async getUserAll() {
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getUserAll(this.paginator.page, this.paginator.size)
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

        validateOwner() {
            if(CONFIG.OWNERS.map(o => o.toLowerCase()).indexOf((this.account || '').toLowerCase()) < 0) {
                this.$root.$emit('ALERT_EVENT', 'You are not allowed here')
                this.$router.push('/')
            }
        },

        onSearch: _.debounce(function () {
            if(this.search) {
                this.data = this.data.filter((item) => {
                    const name = (item.firstname ? item.firstname.toLowerCase() : '') + ' ' + (item.lastname ? item.lastname.toLowerCase() : '')
                    return name.match(this.search)
                })
            }
            else {
                this.getUserAll()
            }
        }, 300)
    }
}
</script>