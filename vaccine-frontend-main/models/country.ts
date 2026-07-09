export class CountryModel {
    id:any = null
    name:any = null
    code:any = null
    continent:any = null
    isActived:any = null
    createdAt:any = null
    updatedAt:any = null
    isDeleted:any = null
}

export class CountryPermissionModel {
    id:any = null
    countryId:any = null
    vaccineId:any = null
    createdAt:any = null

    vaccineName:any = null
    vaccineManufacturer:any = null
    vaccineSlug:any = null
}