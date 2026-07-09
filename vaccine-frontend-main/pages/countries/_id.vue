<template>
    <section class="mt-50">
        <cover doctors header="Countries" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="vaccines-page">
                <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-plus</v-icon>
                        Create Permission
                    </v-btn>
                </div>

                <section class="my-5" v-if="data != null">

                    <div class="withdrawal-content py-9">
                        <h1 class="heading">Allowed Vaccination - {{ data.name }}</h1>
                        
                        <v-simple-table class="my-9 data-table">
                            <template v-slot:default>
                                <thead>
                                    <tr>
                                        <th class="text-left">Picture</th>
                                        <th class="text-left">Vaccine</th>
                                        <th class="text-left">Manufacturer</th>
                                        <th class="text-left">Created At</th>
                                    </tr>
                                </thead>
                                <tbody v-if="permissions.length > 0">
                                    <tr v-for="item in permissions" :key="item.id">
                                        <td>
                                            <v-img max-width="80" :src="require(`@/assets/img/vaccine/${item.vaccineSlug}.jpg`)" v-if="item.vaccineSlug"></v-img>
                                            <v-img max-width="80" :src="require('@/assets/img/no-img.png')" v-else></v-img>
                                        </td>
                                        <td>{{ item.vaccineName }}</td>
                                        <td>{{ item.vaccineManufacturer }}</td>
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
            @success="getPermissionByCountryId()"
		></component>

        <component
			v-bind:is="components.delete"
			v-model="dialogs.delete"
            :data="itemData"
            v-if="dialogs.delete & itemData != []"
			@close="onClose()"
            @success="getPermissionByCountryId()"
		></component>

    </section>
</template>

<script>
import rpc from '@/services/rpc'
import { PaginatorModel } from '@/models/paginator'
import * as _ from "lodash";
import { CountryModel, CountryPermissionModel } from '~/models/country';

export default {
    data() {
        return {
            breadcrumb: [
                { name: 'Home', link: '/' },
                { name: 'Counties', link: null }
            ],
            paginator: new PaginatorModel(),
            data: new CountryModel(),
            permissions: [],
            itemData: null,
            segment: '/countries',
            dialogs: {
				create: false,
                update: false,
                delete: false,
                withdraw: false,
			},
            components: {
				create: () => import('./templates/permission/create.vue'),
                delete: () => import('./templates/permission/delete.vue'),
			},
            id: null,
        }
    },

    watch: {
		$route() {
			this.getCountry()
            this.getPermissionAll()
		}
	},


    mounted() {
        this.id = this.$root.$route.params.id

        this.getCountry()
        this.getPermissionByCountryId()
    },

    methods: {
        async getCountry() {
            try{
                const result = await rpc.getCountry(this.id)
                Object.assign(this.data, result)
            }
            catch(err) {
                this.data = null
                console.error(err)
            }
        },

        async getPermissionByCountryId() {
            this.permissions = []
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getPermissionByCountryId(this.paginator.page, this.paginator.size, this.id)

                result.forEach(async (item) => {
                    var model = new CountryPermissionModel()
                    model.id = item.id
                    model.countryId = item.countryId
                    model.vaccineId = item.vaccineId
                    model.createdAt = item.createdAt

                    const vRes = await rpc.getVaccine(item['vaccineId'])
                    if(vRes) {
                        model.vaccineName = vRes.name
                        model.vaccineManufacturer = vRes.manufacturer
                        model.vaccineSlug = vRes.slug
                    }

                    this.permissions.push(model)
                })
            }
            catch(err) {
                this.permissions = []
                console.error(err)
            }
        },

        async onClose() {
            this.dialogs.create = false
            this.dialogs.delete = false

            this.itemData = null
		}
    }
}
</script>