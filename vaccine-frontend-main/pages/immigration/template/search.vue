<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent max-width="600px">
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="form-modal">
						<v-card-title class="heading">
							<h3>Immigration Form</h3>
						</v-card-title>
						<v-divider></v-divider>

						<v-card-text>
							<v-container>
								
								<v-row class="my-0">
									<v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="Visitor"
											rules="required"
										>
											<label>Visitor</label>
											<v-autocomplete
												v-model="form.userId"
												:items="users"
												item-text="firstname"
												item-value="id"
												:error-messages="errors"
												:loading="isLoading"
												class="form-input"
												autocomplete="off"
												required
                                                color="navlink"
												outlined
												flat
												dense
												clearable
												append-icon="mdi-keyboard-outline"
												@change="onSelect()"
											>
												<template slot="item" slot-scope="data">
													<v-icon size="16" left>mdi-account</v-icon> <small>{{ data.item.firstname }} {{ data.item.lastname }}</small>
												</template>
												<template slot="selection" slot-scope="data">
													{{ data.item.firstname }} {{ data.item.lastname }}
												</template>
											</v-autocomplete>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="12" sm="12" v-if="form.userId">
										<div class="immigration-form">
											<div class="header mb-1">
												Disembarkation card for foreiner
											</div>
											<v-simple-table class="table-form">
												<template v-slot:default>
													<tbody>
														<tr>
															<td>
																<span class="label">Name</span>
															</td>
															<td colspan="2">
																<label>Family Name</label>
																<div class="value">{{ form.userLastname || '-' }}</div>
															</td>
															<td colspan="2">
																<label>Given Name</label>
																<div class="value">{{ form.userFirstname || '-' }}</div>
															</td>
														</tr>
														<tr>
															<td>
																<span class="label">Date of Birth</span>
															</td>
															<td>
																<label>Day</label>
																<div class="value" v-if="form.userDateOfBirth">{{ form.userDateOfBirth | date('DD') }}</div>
																<div class="value" v-else>-</div>
															</td>
															<td>
																<label>Month</label>
																<div class="value" v-if="form.userDateOfBirth">{{ form.userDateOfBirth | date('MM') }}</div>
																<div class="value" v-else>-</div>
															</td>
															<td>
																<label>Year</label>
																<div class="value" v-if="form.userDateOfBirth">{{ form.userDateOfBirth | date('YYYY') }}</div>
																<div class="value" v-else>-</div>
															</td>
															<td>
																<label>Nationality</label>
																<div class="value">{{ form.userNationality || '-' }}</div>
															</td>
														</tr>
														<tr>
															<td>
																<span class="label">Purpose of visit</span>
																<div class="value"></div>
															</td>
															<td colspan="3">
																<div class="d-flex">
																	<v-checkbox
																		class="checkbox-input pr-2"
																		v-model="form.isActived"
																		label="Tourism"
																		color="navlink"
																		:value="true"
																		hide-details
																		:ripple="false"
																		dense
																		readonly
																	></v-checkbox>

																</div>
															</td>
															<td>
																<label>Country</label>
																<div class="value">{{ form.countryName || '-' }}</div>
															</td>
														</tr>
														<tr>
															<td colspan="5">
																<div class="user-vaccines py-5" v-if="vaccines.length > 0">
																	<div class="vaccine-item d-flex py-2" v-for="(item) in vaccines" :key="item.id">
																		<div class="vaccine-prop px-2">
																			<v-icon color="navlink" size="18">mdi-needle</v-icon>
																		</div>
																		<div class="vaccine-prop px-1">{{ item.vaccineName }}</div>
																		<div class="vaccine-prop px-3">{{ item.vaccineManufacturer }}</div>
																		<div class="vaccine-prop px-3">{{ item.inventoryLotNumber }}</div>
																		<div class="vaccine-prop px-3">{{ (item.createdAt *1 ) | date('DD/MM/YYYY') }}</div>
																	</div>
																</div>
																<div class="user-vaccines py-5" v-else>
																	<div class="no-data text-center">
																		Vaccination record was not found
																	</div>
																</div>

															</td>
														</tr>
													</tbody>
												</template>
											</v-simple-table>

											<div class="my-5" v-if="isSubmit">
												<v-alert dense border="left" type="success" v-if="isValid">
													<small>
														You have a permission to visit {{ form.countryName }}
													</small>
												</v-alert>
												<v-alert dense border="left" type="error" v-else>
													<small>
														You are not allowed to visit {{ form.countryName }}
													</small>
												</v-alert>
											</div>
										</div>
									</v-col>

								</v-row>
							</v-container>
						</v-card-text>

						<v-divider></v-divider>
						<v-card-actions>
							<v-spacer></v-spacer>
							<v-btn color="systembar" large tile type="submit" class="btn">Check</v-btn>
							<v-btn color="default" large tile type="submit" class="btn" @click="onClose()">Close</v-btn>
						</v-card-actions>
					</v-card>
				</v-form>
			</v-dialog>
		</ValidationObserver>
	</section>
</template>

<script>
import { UserImmigrationModel, UserVaccineModel } from '@/models/user'
import { CountryPermissionModel } from '~/models/country';
import { PaginatorModel } from '@/models/paginator'
import rpc from '@/services/rpc'
import { contains } from '@amcharts/amcharts4/.internal/core/utils/Iterator';

export default {
    props: {
		value: {
			type: Boolean,
			default: false
		},
		data: {
			type: Object,
			default: null
		}
	},

	data() {
		return {
			dialog: true,
			paginator: new PaginatorModel(),
			form: new UserImmigrationModel(),
			vaccines: [],
			users: [],
			user: null,
			isValid: false,
			isSubmit: false,
			isLoading: false,
		}
	},

	computed: {
		model: {
			get() {
				return this.value
			},
			set(val) {
				this.$emit('input', val)
			}
		}
	},

	mounted() {
		this.onSetData()
		this.getUserAll()
	},

    methods: {
		async onSetData() {
			this.form.countryCode = this.data.code
			this.form.countryName = this.data.name
			this.form.isActived = true
		},

		async getUserAll() {
			this.isLoading = true

			this.users = []
            this.paginator = {
				page: 1,
				size: 1000,
			}

            try{
                const result = await rpc.getUserAll(this.paginator.page, this.paginator.size, this.form.userId)
                this.users = result

				this.isLoading = false
            }
            catch(err) {
                this.users = []

				this.isLoading = false
                console.error(err)
            }
        },

        async onSubmit() {
			this.isSubmit = true
			this.getPermission()

			// Object.assign(this.form, new UserImmigrationModel())
			// if(result['status']) {
            //     this.$nextTick(() => {
			// 		this.onClose()
            //         this.$root.$emit('ALERT_EVENT', 'Update successfully')
			// 	})
			// }
			this.$emit('success')
        },

        onClose() {
			this.model = false

			setTimeout(() => {
				this.$emit('close')
			}, 200)
		},

		async onSelect() {
			this.isSubmit = false

			if(!this.form.userId) {
				return
			}

			try{
				this.vaccines = []

                const uRes = await rpc.getUser(this.form.userId)
				if(uRes) {
					this.form.userFirstname = uRes.firstname
					this.form.userLastname = uRes.lastname
					this.form.userNationality = uRes.nationality
					this.form.userDateOfBirth = ((uRes.dateOfBirth || 0) * 1)

					this.paginator = {
						page: 1,
						size: 20,
					}

					const uvRes = await rpc.getVaccineByUserId(this.paginator.page, this.paginator.size, this.form.userId)
					uvRes.forEach(async (item) => {
						var model = new UserVaccineModel()
						model.id = item.id
						model.vaccineId = item.vaccineId
						model.withdrawalId = item.withdrawalId
						model.createdAt = item.createdAt
						
						//get vaccines
						const vRes = await rpc.getVaccine(item['vaccineId'])
						if(vRes) {
							model.vaccineName = vRes.name
							model.vaccineManufacturer = vRes.manufacturer
							model.vaccineSlug = vRes.slug
						}
						
						//get withdrawls
						const wRes = await rpc.getWithdraw(item['withdrawalId'])
						if(wRes) {
							const iRes = await rpc.getInventory(item['withdrawalId'])
							model.inventoryLotNumber = iRes.lotNumber
						}
						this.vaccines.push(model)
					})
				}
                
            }
            catch(err) {
                this.data = null
                console.error(err)
            }
		},

		async getPermission() {
			try{
				console.log('STATE: ', 'CHECK')
				this.isValid = false

				if(this.vaccines.length < 2) {
					console.log('STATE: ', 'LESS THAN 2')
					return
				}
				
				var count = 0
				this.vaccines.forEach(async (item) => {
					const pRes = await rpc.checkPermissionByVaccineId(this.form.countryCode, item.vaccineId)
					count = pRes == true ? count+1 : count

					if(count > 1) {
						this.isValid = true
						console.log('STATE: ', 'PASSS')
					}
				})

            }
            catch(err) {
                console.error(err)
            }
		}
    }
    


}
</script>