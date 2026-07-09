<template>
    <section class="cover">
        <img class="overlay" :src="img.doctors" :width="width" :height="height" v-if="doctors"/>
        <div class="heading justify-content-center">
            <h1>{{ header }}</h1>
            <div class="breadcrumb">
                <div class="breadcrumb-item" v-for="(item, index) in breadcrumb" :key="index">
                    <div v-if="item.link">
                        <router-link :to="item.link">{{ item.name }}</router-link> 
                        <v-icon color="white">mdi-chevron-right</v-icon>
                    </div>
                    <div v-else>
                        <span>{{ item.name }}</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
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
        doctors: {
            type: [Boolean, String],
            default: null,
        },
        header: {
            type: String,
            default: null,
        },
        breadcrumb: {
            type: Array,
            default: [],
        }
    },
    data() {
        return {
            img: {
                doctors: require('@/assets/img/doctors-cover.png'),
            }
        }
    }
}
</script>