<template>
    <section class="mt-50">
        <cover doctors header="Users" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="vaccines-page">
                <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn mr-5" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-needle</v-icon>
                        Get Vaccine
                    </v-btn>

                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.search = true); (itemData = data)">
                        <v-icon size="24" left>mdi-passport</v-icon>
                        Immigration
                    </v-btn>

                    <v-btn :ripple="false" large color="secondary" tile class="btn ml-5" :loading="isExporting" @click="onDownloadCertificate()" v-if="vaccines.length > 0">
                        <v-icon size="24" left>mdi-file-pdf-box</v-icon>
                        Download Certificate
                    </v-btn>
                </div>

                <section class="my-5" v-if="data != null">

                    <div class="withdrawal-content py-9">
                        <h1 class="heading">Vaccination - {{ `${data.firstname || ''} ${data.lastname || ''}` }}</h1>
                        
                        <v-simple-table class="my-9 data-table">
                            <template v-slot:default>
                                <thead>
                                    <tr>
                                        <th class="text-left">No</th>
                                        <th class="text-left">Vaccine</th>
                                        <th class="text-left">Manufacturer</th>
                                        <th class="text-left">Lot Number</th>
                                        <th class="text-left">Organization</th>
                                        <th class="text-left">Date</th>
                                        <th class="text-center">Certificate</th>
                                    </tr>
                                </thead>
                                <tbody v-if="vaccines.length > 0">
                                    <tr v-for="(item, index) in vaccines" :key="item.id">
                                        <td>{{ index+1 }}</td>
                                        <td>{{ item.vaccineName }}</td>
                                        <td>{{ item.vaccineManufacturer }}</td>
                                        <td>{{ item.inventoryLotNumber }}</td>
                                        <td>{{ item.organization }}</td>
                                        <td>{{ (item.createdAt * 1) | date('DD/MM/YYYY') }}</td>
                                        <td class="text-center">
                                            <v-icon color="success">mdi-check-bold</v-icon>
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

                </section>
                <section v-else>
                    <p class="no-data my-12">
                        No data available
                    </p>
                </section>

            </v-container>
        </section>

        <div class="certificate-print" ref="certificate">
            <div class="certificate-border">
                <h2 class="certificate-title">Certificate of Vaccination</h2>
                <p class="certificate-sub">Issued by Vaccine Immigration Platform</p>

                <table class="certificate-info">
                    <tbody>
                        <tr>
                            <td class="label">Name</td>
                            <td>{{ `${data.firstname || ''} ${data.lastname || ''}` }}</td>
                            <td class="label">Nationality</td>
                            <td>{{ data.nationality }}</td>
                        </tr>
                        <tr>
                            <td class="label">Date of Birth</td>
                            <td>{{ (data.dateOfBirth * 1) | date('DD/MM/YYYY') }}</td>
                            <td class="label">Wallet</td>
                            <td>{{ data.wallet }}</td>
                        </tr>
                    </tbody>
                </table>

                <table class="certificate-vaccines">
                    <thead>
                        <tr>
                            <th>No</th>
                            <th>Vaccine</th>
                            <th>Manufacturer</th>
                            <th>Lot Number</th>
                            <th>Organization</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(item, index) in vaccines" :key="item.id">
                            <td>{{ index+1 }}</td>
                            <td>{{ item.vaccineName }}</td>
                            <td>{{ item.vaccineManufacturer }}</td>
                            <td>{{ item.inventoryLotNumber }}</td>
                            <td>{{ item.organization }}</td>
                            <td>{{ (item.createdAt * 1) | date('DD/MM/YYYY') }}</td>
                        </tr>
                    </tbody>
                </table>

                <p class="certificate-footer">Issued on {{ new Date() | date('DD/MM/YYYY HH:mm') }}</p>
            </div>
        </div>

        <component
			v-bind:is="components.create"
			v-model="dialogs.create"
            v-if="dialogs.create"
			@close="onClose()"
            @success="getVaccineByUserId()"
		></component>

         <component
			v-bind:is="components.search"
			v-model="dialogs.search"
            :data="itemData"
            v-if="dialogs.search && itemData != null"
			@close="onClose()"
		></component>

    </section>
</template>

<script>
import rpc from '@/services/rpc'
import { PaginatorModel } from '@/models/paginator'
import * as _ from "lodash";
import { UserModel, UserVaccineModel } from '~/models/user';

export default {
    data() {
        return {
            breadcrumb: [
                { name: 'Home', link: '/' },
                { name: 'Users', link: null }
            ],
            paginator: new PaginatorModel(),
            data: new UserModel(),
            vaccines: [],
            itemData: null,
            segment: '/users',
            dialogs: {
				create: false,
                search: false,
			},
            components: {
				create: () => import('./templates/inject/create.vue'),
                search: () => import('./templates/immigration/search.vue'),
			},
            id: null,
            isExporting: false,
        }
    },

    watch: {
		$route() {
			this.getUser()
            this.getVaccineByUserId()
		}
	},


    mounted() {
        this.id = this.$root.$route.params.id

        this.getUser()
        this.getVaccineByUserId()
    },

    methods: {
        async getUser() {
            try{
                const result = await rpc.getUser(this.id)
                Object.assign(this.data, result)
            }
            catch(err) {
                this.data = null
                console.error(err)
            }
        },

        async getVaccineByUserId() {
            this.vaccines = []
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getVaccineByUserId(this.paginator.page, this.paginator.size, this.id)
                
                result.forEach(async (item) => {
                    var model = new UserVaccineModel()
                    model.id = item.id
                    model.vaccineId = item.vaccineId
                    model.withdrawalId = item.withdrawalId
                    model.organization = item.organization
                    model.createdAt = item.createdAt
                    
                    const vRes = await rpc.getVaccine(item['vaccineId'])
                    if(vRes) {
                        model.vaccineName = vRes.name
                        model.vaccineManufacturer = vRes.manufacturer
                        model.vaccineSlug = vRes.slug
                    }
                    
                    const wRes = await rpc.getWithdraw(item['withdrawalId'])
                    if(wRes) {
                        const iRes = await rpc.getInventory(item['withdrawalId'])
                        model.inventoryLotNumber = iRes.lotNumber
                    }
                    
                    this.vaccines.push(model)
                })
            }
            catch(err) {
                this.vaccines = []
                console.error(err)
            }
        },

        async onClose() {
            this.dialogs.create = false
            this.dialogs.search = false

            this.itemData = null
		},

        async onDownloadCertificate() {
            this.isExporting = true

            try {
                const html2canvas = (await import('html2canvas')).default
                const { jsPDF } = await import('jspdf')

                const el = this.$refs.certificate
                const canvas = await html2canvas(el, { scale: 2, useCORS: true })
                const image = canvas.toDataURL('image/png')

                const pdf = new jsPDF('p', 'mm', 'a4')
                const width = pdf.internal.pageSize.getWidth()
                const height = (canvas.height * width) / canvas.width

                pdf.addImage(image, 'PNG', 0, 0, width, height)
                pdf.save(`certificate-${this.data.firstname || 'user'}-${this.data.lastname || ''}.pdf`)
            }
            catch(err) {
                console.error(err)
                this.$root.$emit('ALERT_EVENT', 'Failed to generate certificate')
            }

            this.isExporting = false
        }
    }
}
</script>

<style scoped>
.certificate-print {
    position: fixed;
    top: 0;
    left: -9999px;
    width: 800px;
    background: #fff;
    padding: 20px;
}
.certificate-border {
    border: 6px double #0069ff;
    padding: 30px;
    font-family: Arial, sans-serif;
    color: #1a1a1a;
}
.certificate-title {
    text-align: center;
    margin: 0;
    color: #0069ff;
}
.certificate-sub {
    text-align: center;
    margin: 4px 0 24px;
    color: #555;
}
.certificate-info {
    width: 100%;
    margin-bottom: 20px;
    border-collapse: collapse;
}
.certificate-info td {
    padding: 6px 10px;
    border: 1px solid #ddd;
}
.certificate-info .label {
    font-weight: bold;
    background: #f5f8ff;
    width: 15%;
}
.certificate-vaccines {
    width: 100%;
    border-collapse: collapse;
}
.certificate-vaccines th, .certificate-vaccines td {
    border: 1px solid #ddd;
    padding: 8px 10px;
    text-align: left;
}
.certificate-vaccines th {
    background: #0069ff;
    color: #fff;
}
.certificate-footer {
    text-align: right;
    margin-top: 20px;
    color: #666;
    font-size: 12px;
}
</style>