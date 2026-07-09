<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent max-width="600px">
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="form-modal">
						<v-card-title class="heading">
							<h3>Update</h3>
						</v-card-title>
						<v-divider></v-divider>

						<v-card-text>
							<v-container>
								
								<v-row class="my-0">
									<v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="Name"
											rules="required"
										>
											<label>Name</label>
											<v-text-field
												v-model="form.name"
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
											name="code"
											rules="required"
										>
											<label>Code</label>
											<v-text-field
												v-model="form.code"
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
											name="continent"
											rules="required"
										>
											<label>Continent</label>
											<v-select
												v-model="form.continent"
												:items="[ 
													{ name: 'Select', value: null },
													{ name: 'Asia', value: 'Asia' },
													{ name: 'Africa', value: 'Africa' },
													{ name: 'Europe', value: 'Europe' },
													{ name: 'North America', value: 'North America' },
													{ name: 'South America', value: 'South America' },
													{ name: 'Australia/Oceania', value: 'Australia/Oceania' },
													{ name: 'Antarctica', value: 'Antarctica' },
												]"
												item-text="name"
												item-value="value"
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
                                        <v-checkbox
                                            class="checkbox-input"
                                            v-model="form.isActived"
                                            label="Select as active"
                                            color="navlink"
                                            :value="true"
                                            hide-details
                                            :ripple="false"
                                        ></v-checkbox>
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
import { CountryModel } from '@/models/country'
import rpc from '@/services/rpc'

export default {
    props: {
		value: {
			type: Boolean,
			default: false
		},
		data: {
			type: Array,
			default: null
		}
	},

	data() {
		return {
			dialog: true,
			form: new CountryModel(),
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
	},

    methods: {
		async onSetData() {
			this.form.id = this.data.id
			this.form.name = this.data.name
			this.form.code = this.data.code
			this.form.continent = this.data.continent
			this.form.isActived = this.data.isActived
		},

        async onSubmit() {
			const result = await rpc.updateCountry(
				this.form.id,
				this.form.name,
				this.form.code,
				this.form.continent,
				this.form.isActived,
			)

			Object.assign(this.form, new CountryModel())
			if(result['status']) {
                this.$nextTick(() => {
					this.onClose()
                    this.$root.$emit('ALERT_EVENT', 'Update successfully')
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