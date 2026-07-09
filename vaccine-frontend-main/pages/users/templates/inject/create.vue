<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent max-width="600px">
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="form-modal">
						<v-card-title class="heading">
							<h3>Create</h3>
						</v-card-title>
						<v-divider></v-divider>

						<v-card-text>
							<v-container>

								<v-row class="my-0">
									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="Date"
											rules="required"
										>	
											<label>Date</label>
											<v-menu
												ref="dateMenu"
												v-model="dateMenu"
												:close-on-content-click="false"
												transition="scale-transition"
												offset-y
												max-width="290px"
												min-width="auto"
											>
												<template v-slot:activator="{ on, attrs }">
													<v-text-field
														v-model="form.createdAt"
														persistent-hint
														:error-messages="errors"
														class="form-input"
														autocomplete="off"
														required
														color="navlink"
														outlined
														flat
														dense
														v-bind="attrs"
														v-on="on"
													></v-text-field>
												</template>
												<v-date-picker
													v-model="form.createdAt"
													no-title
													@input="dateMenu = false"
													@change="onCheckUser()"
												></v-date-picker>
											</v-menu>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="Organization"
											rules="required"
										>
											<label>Organization</label>
											<v-text-field
												v-model="form.organization"
												:error-messages="errors"
												class="form-input"
												autocomplete="off"
												required
                                                color="navlink"
												outlined
												flat
												dense
											>
											</v-text-field>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="lotNumber"
											rules="required"
										>
											<label>Vaccine</label>
											<v-select
												v-model="form.vaccineId"
												:items="vaccines"
												item-text="name"
												item-value="id"
												:error-messages="errors"
												class="form-input"
												autocomplete="off"
												required
                                                color="navlink"
												outlined
												flat
												dense
												@change="onGetWhitdrawal()"
											>
											</v-select>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="lotNumber"
											rules="required"
											v-if="whitdrawals.length > 0"
										>
											<label>Inventory</label>
											<v-select
												v-model="form.withdrawalId"
												:items="whitdrawals"
												item-text="lotNumber"
												item-value="inventoryId"
												:error-messages="errors"
												class="form-input"
												autocomplete="off"
												required
                                                color="navlink"
												outlined
												flat
												dense
											>
											</v-select>
										</ValidationProvider>

									</v-col>

									<v-col cols="12" md="12" sm="12">
										<div v-if="form.vaccineId && whitdrawals.length == 0">
											<v-alert dense border="left" type="error">
												<small>
													The vaccine that were seleted is out of stock
												</small>
											</v-alert>
										</div>

										<div v-if="form.createdAt && !isVaccinable">
											<v-alert dense border="left" type="error">
												<small>
													Minimum of duration is 3 months
												</small>
											</v-alert>
										</div>
									</v-col>

								</v-row>
							</v-container>
						</v-card-text>

						<v-divider></v-divider>
						<v-card-actions>
							<v-spacer></v-spacer>
							<v-btn color="systembar" large tile type="submit" class="btn" :disabled="!form.withdrawalId && !isVaccinable">OK</v-btn>
							<v-btn color="default" large tile type="submit" class="btn" @click="onClose()">Close</v-btn>
						</v-card-actions>
					</v-card>
				</v-form>
			</v-dialog>
		</ValidationObserver>
	</section>
</template>

<script>
import dayjs from 'dayjs'
import { UserVaccineModel } from '@/models/user'
import { VaccineInventoryModel } from '@/models/vaccine'
import { PaginatorModel } from '@/models/paginator'
import rpc from '@/services/rpc'

export default {
    props: {
		value: {
			type: Boolean,
			default: false
		},
	},

	data() {
		return {
			dialog: true,
			paginator: new PaginatorModel(),
			form: new UserVaccineModel(),
			vaccines: [],
			whitdrawals: [],
			dateMenu: null,
			userVaccines: [],
			id: null,
			isVaccinable: false,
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
		this.getVaccineAll()
		this.getVaccineByUserId()
	},

    methods: {
		async getVaccineAll() {
            this.paginator = {
				page: 1,
				size: 100,
			}

            try{
                const result = await rpc.getVaccineAll(this.paginator.page, this.paginator.size)
                this.vaccines = result
            }
            catch(err) {
                this.vaccines = []
                console.error(err)
            }
        },

        async onSubmit() {
			const createdAt = dayjs(this.form.createdAt).unix()

			const result = await rpc.inject(
				this.$root.$route.params.id,
				this.form.vaccineId,
				this.form.withdrawalId,
				this.form.organization,
				createdAt,
			)

			Object.assign(this.form, new UserVaccineModel())
			if(result['status']) {
                this.$nextTick(() => {
					this.onClose()
                    this.$root.$emit('ALERT_EVENT', 'Create successfully')
				})
			}
			this.$emit('success')
        },

		async onGetWhitdrawal() {
			this.form.withdrawalId = null

			this.whitdrawals = []

			this.paginator = {
				page: 1,
				size: 100,
			}

            try{
                const result = await rpc.getWithdrawAll(this.paginator.page, this.paginator.size, this.form.vaccineId)
			
				result.forEach(async (item) => {
					var model = new VaccineInventoryModel()
					
					const iRes = await rpc.getInventory(item['inventoryId'])
					if(iRes) {
						model.inventoryId = iRes.id
						model.lotNumber = iRes.lotNumber
					}
					

					this.whitdrawals.push(model)
				})
            }
            catch(err) {
                this.whitdrawals = []
                console.error(err)
            }
		},

        onClose() {
			this.model = false

			setTimeout(() => {
				this.$emit('close')
			}, 200)
		},

		async getVaccineByUserId() {
            this.userVaccines = []
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getVaccineByUserId(this.paginator.page, this.paginator.size, this.$root.$route.params.id)
				this.userVaccines = result
            }
            catch(err) {
                this.userVaccines = []
                console.error(err)
            }
        },

		onCheckUser() {
			this.isVaccinable = true

			if(this.userVaccines.length > 0) {
				const date1 = dayjs(this.form.createdAt)

				this.userVaccines.forEach((item) => {
					const date2 = dayjs(item.createdAt*1000)
					const diff = date1.diff(date2, 'month')

					if(diff < 3) {
						this.isVaccinable = false
					}
				})
			}
		}
    }
    


}
</script>