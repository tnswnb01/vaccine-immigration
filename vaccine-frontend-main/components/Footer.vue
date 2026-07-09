<template>
    <section>
        <v-footer dark padless class="footer">
            <v-card flat tile color="footer" min-width="100%">
                <v-card-text></v-card-text>
                <v-card-text class="white--text pt-5">
                    <v-container>
                        <v-row>
                            <v-col cols="12" md="3" class="pa-3">
                                <h5 class="pb-5">Quick Contacts</h5>
                                <p>If you have any questions or need help, feel free to contact with our team.</p>

                                <p>199 Moo 6, Sukhumvit Road, Tung Sukla, Sri Racha, Chon Buri, 20230 THAILAND</p>
                            </v-col>

                            <v-col cols="12" md="2" class="pa-3">
                                <h5 class="pb-5">Quick Links</h5>
                                <ul>
                                    <li>
                                        <router-link to="/">Home</router-link>
                                    </li>
                                    <li>
                                        <router-link to="/doctors">Doctors</router-link>
                                    </li>
                                    <li>
                                        <router-link to="/vaccines">Vaccines</router-link>
                                    </li>
                                    <li>
                                        <router-link to="/records">Records</router-link>
                                    </li>
                                </ul>
                            </v-col>

                            <v-col cols="12" md="2" class="pa-3">
                                <h5 class="pb-5">Vaccines</h5>
                                <ul>
                                    <li>
                                        <router-link to="/">Pfizer</router-link>
                                    </li>
                                    <li>
                                        <router-link to="/">Moderna</router-link>
                                    </li>
                                </ul>
                            </v-col>

                            <v-col cols="12" md="2" class="pa-3">
                                <h5 class="pb-5">Vaccines</h5>
                                <ul>
                                    <li>
                                        <router-link to="/">Pfizer</router-link>
                                    </li>
                                    <li>
                                        <router-link to="/">Moderna</router-link>
                                    </li>
                                </ul>
                            </v-col>

                            <v-col cols="12" md="3" class="pa-3 text-right">
                                <h5 class="pb-5">Immigration</h5>
                                
                                <v-btn :ripple="false" x-large color="primary" tile>
                                    <v-icon size="28" left>mdi-passport</v-icon>
                                    Immigration 
                                </v-btn>
                            </v-col>
                        </v-row>
                    </v-container>
                </v-card-text>

                <v-card-text class="white copyright">
                    <v-container class="d-flex">
                        <div>
                            ©2022 Kasetsart University, All Rights Reserved.
                        </div>
                        <v-spacer />
                        <div>
                            Computer Science
                        </div>
                    </v-container>
                </v-card-text>
            </v-card>
        </v-footer>
    </section>
</template>

<script>
export default {
    
}
</script>