export class VaccineModel {
    id:any = null
    name:any = null
    description:any = null
    manufacturer:any = null
    slug:any = null
    isActived = null
    createdAt:any = null
    updateddAt:any = null
    isDeleted:any = null
}
export class VaccineInventoryModel {
    id:any = null
    vaccineId:any = null
    lotNumber:any = null
    vendor:any = null
    total:any = null
    remaining:any = null
    createdAt:any = null
    updateddAt:any = null
    isDeleted:any = null
}

export class VaccineWithdrawalModel {
    id:any = null
    vaccineId:any = null
    inventoryId:any = null
    quantity:any = null
    createdAt:any = null
}