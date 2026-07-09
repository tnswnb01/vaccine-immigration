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
									<v-col cols="12" md="12" sm="12">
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
											>
											</v-select>
										</ValidationProvider>
									</v-col>

								</v-row>
							</v-container>
						</v-card-text>

						<v-divider></v-divider>
						<v-card-actions>
							<v-spacer></v-spacer>
							<v-btn color="systembar" large tile type="submit" class="btn">OK</v-btn>
							<v-btn color="default" large tile type="submit" class="btn" @click="onClose()">Close</v-btn>
						</v-card-actions>
					</v-card>
				</v-form>
			</v-dialog>
		</ValidationObserver>
	</section>
</template>

<script>
import { CountryPermissionModel } from '@/models/country'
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
			form: new CountryPermissionModel(),
			vaccines: [],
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
			const result = await rpc.mintPermission(
				this.$root.$route.params.id,
				this.form.vaccineId,
			)

			Object.assign(this.form, new CountryPermissionModel())
			if(result['status']) {
                this.$nextTick(() => {
					this.onClose()
                    this.$root.$emit('ALERT_EVENT', 'Create successfully')
				})
			}
			this.$emit('success')
        },

        onClose() {
			this.model = false

			setTimeout(() => {
				this.$emit('close')
			}, 200)
		}
    }
    


}
</script>