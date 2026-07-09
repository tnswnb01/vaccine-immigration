<template>
    <v-snackbar v-model="snackbar" :timeout="timeout" multiLine v-if="text" right top>
      {{ text }}
      <template v-slot:action="{ attrs }">
        <v-btn color="error" text  v-bind="attrs" @click="snackbar = false">
          Close
        </v-btn>
      </template>
    </v-snackbar>
</template>

<script>
export default {
    data() {
        return {
            snackbar: false,
            timeout: 5000,
            text: null,
        }
    },

    mounted() {
        this.$root.$on('ALERT_EVENT', (text) => {
            if(text) {
                this.text = text
                this.snackbar = true
            }
            
        })
    },
}
</script>