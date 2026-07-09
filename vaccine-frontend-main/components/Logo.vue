<template>
    <img :src="full ? img['full'] : img['small']" :width="width" :height="height" />
</template>

<script>
export default {
    props: {
        width: {
            type: [Number, String],
            default: null,
        },
        height: {
            type: [Number, String],
            default: null,
        },
        full: {
            type: [Boolean, String],
            default: null,
        }
    },
    data() {
        return {
            img: {
                small: require('@/assets/img/logo.png'),
                full: require('@/assets/img/logo-full.png'),
            }
        }
    }
}
</script>