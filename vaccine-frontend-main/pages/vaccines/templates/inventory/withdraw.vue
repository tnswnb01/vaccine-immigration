<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent max-width="600px">
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="form-modal">
						<v-card-title class="heading">
							<h3>Withdraw {{ `#${data.id}-${data.lotNumber}` }}</h3>
						</v-card-title>
						<v-divider></v-divider>

						<v-card-text>
							<v-container>

								<v-row class="my-0">
									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="quantity"
											rules="required"
										>
											<label>Quantity</label>
											<v-text-field
												v-model="form.quantity"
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
import { VaccineWithdrawalModel } from '@/models/vaccine'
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
			form: new VaccineWithdrawalModel(),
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
			this.form.id = this.$root.$route.params.id,
			this.form.vaccineId = this.data.vaccineId
			this.form.inventoryId = this.data.id
		},

        async onSubmit() {
			const result = await rpc.withdraw(
				this.$root.$route.params.id,
				this.form.vaccineId,
				this.form.quantity,
			)

			Object.assign(this.form, new VaccineWithdrawalModel())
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