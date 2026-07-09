<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent fullscreen>
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="search-modal">
						<v-card-title>
                            <v-spacer />
							<v-btn color="primary" tile height="70" width="70" @click="onClose()">
								X
							</v-btn>
						</v-card-title>

						<v-card-text style="height: 150px">
							<v-container>
								<v-row justify="center" class="my-10">
									<v-col cols="12" md="6" sm="6">
										<ValidationProvider
											v-slot="{ errors }"
											name="Search"
											rules="maxLength:100"
										>
											<v-text-field
												v-model="form"
												:error-messages="errors"
												class="search-input"
												placeholder="Enter text to search"
												autocomplete="off"
                                                prepend-inner-icon="mdi-magnify"
												required
                                                color="navlink"
                                                height="65"
											>
                                                <template slot="prepend-inner">
                                                    <v-icon color="navlink" size="65">mdi-magnify</v-icon>
                                                </template>
											</v-text-field>
										</ValidationProvider>
									</v-col>
								</v-row>
							</v-container>
						</v-card-text>

						<v-divider></v-divider>
						<v-card-actions>
							<v-spacer></v-spacer>
							

							<!-- <v-btn color="pink" text type="submit">
								{{ $t('OK') }}
							</v-btn> -->
						</v-card-actions>
					</v-card>
				</v-form>
			</v-dialog>
		</ValidationObserver>
	</section>
</template>

<script>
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
			form: null,
			deliveryMenu: false,
			date: null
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
        onSubmit() {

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