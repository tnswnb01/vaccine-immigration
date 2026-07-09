<template>
    <section class="mt-50">
        <cover doctors header="Immigration" :breadcrumb="breadcrumb" />

        <section class="page-content py-5">
            <v-container class="vaccines-page">
                <!-- <div class="action d-flex my-5">
                    <v-btn :ripple="false" large color="primary" tile class="btn" @click=";(dialogs.create = true)">
                        <v-icon size="24" left>mdi-magnify</v-icon>
                        Search
                    </v-btn>
                </div> -->

                <section>
                    <div class="my-12">
                        <div class="map-content" ref="chartdiv"></div>
                    </div>
                </section>

            </v-container>
        </section>

        <component
			v-bind:is="components.search"
			v-model="dialogs.search"
            :data="itemData"
            v-if="dialogs.search && itemData != null"
			@close="onClose()"
		></component>

    </section>
</template>

<script>
import rpc from '@/services/rpc'
import { CountryPermissionModel } from '@/models/country'
import { PaginatorModel } from '@/models/paginator'

export default {
    data() {
        return {
            breadcrumb: [
                { name: 'Home', link: '/' },
                { name: 'Immigration', link: null }
            ],
            paginator: new PaginatorModel(),
            model: new CountryPermissionModel(),
            data: [],
            itemData: null,
            segment: '/countries',
            dialogs: {
				search: false,
			},
            components: {
				search: () => import('./template/search.vue'),
			},
            map: null,
            worldPolygonSeries: null,
        }
    },

    watch: {
		$route() {
			this.getCountryAll()
		}
	},


    mounted() {
        this.getCountryAll()
        this.initMap()
    },

    methods: {
        async getCountryAll() {
            this.paginator = {
				page: Number(this.$route.query.page) || 1,
				size: Number(this.$route.query.size) || 20,
			}

            try{
                const result = await rpc.getCountryAll(this.paginator.page, this.paginator.size)
                this.data = result
            }
            catch(err) {
                this.data = []
                console.error(err)
            }
        },

        async onClose() {
			this.dialogs.search = false

            this.itemData = null
		},

        initMap() {
            let { am4core, am4charts, am4maps, am4geodata_worldUltra, am4geodata_worldLow, am4geodata_data_countries2, am4themes_animated, am4themes_dark } = this.$am4core()
            let continents = { "AF": 0, "AN": 1, "AS": 2, "EU": 3, "NA": 4, "OC": 5, "SA": 6 }

            this.map = am4core.create(this.$refs.chartdiv, am4maps.MapChart)

            // Set map definition
            this.map.geodata = am4geodata_worldLow
            
            // Set projection
            this.map.projection = new am4maps.projections.Miller()

            // Zoom control
            this.map.zoomControl = new am4maps.ZoomControl()
            
            this.map.maxZoomLevel = 5
            this.map.draggable = false

            // The world
            this.worldPolygonSeries = this.map.series.push(new am4maps.MapPolygonSeries())
            this.worldPolygonSeries.useGeodata = true
            this.worldPolygonSeries.exclude = ["AQ"]
            this.worldPolygonSeries.geodata = am4geodata_worldLow;

            // Configure series
            var polygonTemplate = this.worldPolygonSeries.mapPolygons.template
            polygonTemplate.tooltipText = "{name}"
            polygonTemplate.fill = am4core.color("#eee")
            polygonTemplate.nonScalingStroke  = true
            polygonTemplate.strokeOpacity = 0.5;
            polygonTemplate.propertyFields.fill = "color";

            // Create hover state and set alternative fill color
            var hs = polygonTemplate.states.create("hover")
            hs.properties.fill = am4core.color("#c90341")
            
            // Events
            polygonTemplate.events.on("hit", async (ev) => {
                var model = {
                    code: ev.target.dataItem.dataContext.id,
                    name: ev.target.dataItem.dataContext.name,
                }
                
                this.itemData = model
                this.dialogs.search = true
            })

            // Set up data for countries
            let data = [];
            for(var id in am4geodata_data_countries2) {
                if (am4geodata_data_countries2.hasOwnProperty(id)) {
                    var country = am4geodata_data_countries2[id]
                    if (country.maps.length) {

                        var color = am4core.color("#fff")
                        if(country.continent_code == 'AF') color = am4core.color("#9265b8")
                        else if (country.continent_code == 'AN') color = am4core.color("#97afdb")
                        else if (country.continent_code == 'AS') color = am4core.color("#ec6b56")
                        else if (country.continent_code == 'EU') color = am4core.color("#1cbc9a")
                        else if (country.continent_code == 'NA') color = am4core.color("#53abd1")
                        else if (country.continent_code == 'OC') color = am4core.color("#a38f84")
                        else if (country.continent_code == 'SA') color = am4core.color("#f8db65")
                        else color = am4core.color("#97afdb")

                        data.push({
                            id: id,
                            color: color,
                            // color: this.map.colors.getIndex(continents[country.continent_code]),
                            map: country.maps[0]
                        });
                    }
                }
            }
            this.worldPolygonSeries.data = data;

        },
    }
}
</script>