<template>
    <section>
        <v-system-bar height="63" color="systembar" app dark class="systembar">
            <div class="px-5">
                <v-icon left size="18" color="systembar_active">mdi-information</v-icon>
                Our project is under developing.
                <router-link class="mr-2" to="/">Click here to see more detail</router-link>
            </div>

            <v-spacer />

            <div class="px-5">
                <v-icon left size="18" color="systembar_active">mdi-phone</v-icon>
                Emergency Line: (66) 089-999-9999 
            </div>

            <div class="px-5">
                <v-icon left size="18" color="systembar_active">mdi-map-marker</v-icon>
                Location: (+66) Kasetsart University
            </div>

            <div class="px-5">
                <v-icon left size="18" color="systembar_active">mdi-clock</v-icon>
                Location: Mon - Fri: 9.00am - 4.00pm
            </div>
        </v-system-bar>
    </section>
</template>