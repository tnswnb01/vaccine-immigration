export class UserModel {
    id:any = null
    firstname:any = null
    lastname:any = null
    dateOfBirth:any = null
    nationality:any = null
    congenitalDisease:any = null
    allergies:any = null
    isActived:any = null
    wallet:any = null
}

export class UserVaccineModel {
    id:any = null
    userId:any = null
    withdrawalId:any = null
    organization:any = null
    createdAt:any = null

    vaccineId:any = null
    vaccineName:any = null
    vaccineManufacturer:any = null
    vaccineSlug:any = null

    inventoryId:any = null
    inventoryLotNumber:any = null
}

export class UserImmigrationModel {
    id:any = null
    userId:any = null
    countryId:any = null
    isActived:any = null

    userFirstname:any = null
    userLastname:any = null
    userDateOfBirth:any = null
    userNationality:any = null

    countryCode:any = null
    countryName:any = null
}