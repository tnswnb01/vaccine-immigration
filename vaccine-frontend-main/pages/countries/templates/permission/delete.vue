<template>
    <section>
		<ValidationObserver ref="observer" v-slot="{ passes }">
			<v-dialog v-model="model" scrollable persistent max-width="450">
				<v-form @submit.stop.prevent="passes(onSubmit)" lazy-validation>
					<v-card class="form-modal">
						<v-card-title class="heading">
							<h3>Delete</h3>
						</v-card-title>
						<v-divider></v-divider>

						<v-card-text>
							<v-container>
								Are you sure to permanatly delete this item?
							</v-container>
						</v-card-text>

						<v-card-actions class="d-flex justify-center pb-5">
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
			form: new CountryPermissionModel(),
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
		},

        async onSubmit() {
			const result = await rpc.burnPermission(
				this.form.id,
			)

			Object.assign(this.form, new CountryPermissionModel())
			if(result['status']) {
                this.$nextTick(() => {
					this.onClose()
                    this.$root.$emit('ALERT_EVENT', 'Delete successfully')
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