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
											name="Firstname"
											rules="required"
										>
											<label>Firstname</label>
											<v-text-field
												v-model="form.firstname"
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
											name="Lastname"
											rules="required"
										>
											<label>Lastname</label>
											<v-text-field
												v-model="form.lastname"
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
											name="DateOfBirth"
											rules="required"
										>	
											<label>Date of Birth</label>
											<!-- <v-text-field
												v-model="form.dateOfBirth"
												:error-messages="errors"
												class="form-input"
												autocomplete="off"
												required
                                                color="navlink"
												outlined
												flat
												dense
											>
											</v-text-field> -->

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
														v-model="form.dateOfBirth"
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
													v-model="form.dateOfBirth"
													no-title
													@input="dateMenu = false"
												></v-date-picker>
											</v-menu>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="Nationality"
											rules="required"
										>
											<label>Nationality</label>
											<v-text-field
												v-model="form.nationality"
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

									<!-- <v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="CongenitalDisease"
											rules=""
										>
											<label>Congenital Disease</label>
											<v-combobox
												v-model="form.congenitalDisease"
												:items="[]"
												:search-input.sync="search"
												:error-messages="errors"
												hide-selected
												multiple
												class="form-input"
												persistent-hint
												small-chips
												deletable-chips
												color="navlink"
												outlined
												flat
											>
												<template v-slot:no-data>
													<v-list-item>
														<v-list-item-content>
															<v-list-item-title>
																<strong>{{ search }}</strong>
															</v-list-item-title>
														</v-list-item-content>
														</v-list-item>
												</template>
											</v-combobox>
										</ValidationProvider>
									</v-col>

									<v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="Allergies"
											rules=""
										>
											<label>Allergies</label>
											<v-combobox
												v-model="form.allergies"
												:items="[]"
												:search-input.sync="search"
												:error-messages="errors"
												hide-selected
												multiple
												class="form-input"
												persistent-hint
												small-chips
												deletable-chips
												color="navlink"
												outlined
												flat
											>
												<template v-slot:no-data>
													<v-list-item>
														<v-list-item-content>
															<v-list-item-title>
																<strong>{{ search }}</strong>
															</v-list-item-title>
														</v-list-item-content>
													</v-list-item>
												</template>
											</v-combobox>
										</ValidationProvider>
									</v-col> -->

									<v-col cols="12" md="12" sm="12">
										<ValidationProvider
											v-slot="{ errors }"
											name="Wallet"
											rules="required"
										>
											<label>Wallet Address</label>
											<v-text-field
												v-model="form.wallet"
												:error-messages="errors"
												hint="The wallet address this user will log in with to view their own vaccine passport"
												persistent-hint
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
import dayjs from 'dayjs'
import { UserModel } from '@/models/user'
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
			form: new UserModel(),
			search: null,
			dateMenu: null,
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

	mounted() {},

    methods: {
        async onSubmit() {
			const dob = dayjs(this.form.dateOfBirth).unix()

			const result = await rpc.mintUser(
				this.form.firstname,
				this.form.lastname,
				dob,
				this.form.nationality,
				this.form.congenitalDisease || [],
				this.form.allergies || [],
				this.form.isActived,
				this.form.wallet,
			)

			Object.assign(this.form, new UserModel())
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