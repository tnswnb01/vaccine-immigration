<template>
  <v-row justify="center" align="center">
    
  </v-row>
</template>

<script>
export default {
  name: 'IndexPage',
  watch: {
		$route() {
			this.$router.push('/immigration')
		}
	},
  mounted() {
    this.$router.push('/immigration')
  }
}
</script>
