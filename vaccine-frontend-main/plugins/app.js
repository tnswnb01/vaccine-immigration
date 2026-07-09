import Vue from 'vue'
import { ValidationProvider, ValidationObserver } from 'vee-validate'
import veeValidate from '@/plugins/vee-validate'

Vue.component('ValidationProvider', ValidationProvider)
Vue.component('ValidationObserver', ValidationObserver)

Vue.use(veeValidate)