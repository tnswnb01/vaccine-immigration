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

									<v-col cols="12" md="12" sm="12">
                                        <ValidationProvider
                                            v-slot="{ errors }"
                                            name="Description"
                                            rules="maxLength:500"
                                        >
											<label>Description</label>
                                            <v-textarea
                                                v-model="form.description"
                                                :error-messages="errors"
                                                flat 
                                                class="form-input" 
                                                autocomplete="off"
												color="navlink"
                                                rows="3"
                                                solo
												outlined
                                                dense
                                            >
                                            </v-textarea>
                                        </ValidationProvider>
                                    </v-col>

									<v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="manufacturer"
											rules="required"
										>	
											<label>Manufacturer</label>
											<v-text-field
												v-model="form.manufacturer"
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
											name="slug"
											rules="required"
										>
											<label>Slug</label>
											<v-text-field
												v-model="form.slug"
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
import { VaccineModel } from '@/models/vaccine'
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
			form: new VaccineModel(),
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
			this.form.description = this.data.description
			this.form.manufacturer = this.data.manufacturer
			this.form.slug = this.data.slug
			this.form.isActived = this.data.isActived
		},

        async onSubmit() {
			const result = await rpc.updateVaccine(
				this.form.id,
				this.form.name,
				this.form.description,
				this.form.manufacturer,
				this.form.slug,
				this.form.isActived,
			)

			Object.assign(this.form, new VaccineModel())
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