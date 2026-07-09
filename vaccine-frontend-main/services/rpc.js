import * as vaccine from '@/services/vaccine' 
import * as vaccineInventory from '@/services/vaccineInventory' 
import * as vaccineWithdrawal from '@/services/vaccineWithdrawal' 
import * as user from '@/services/user' 
import * as userVaccine from '@/services/userVaccine' 
import * as country from '@/services/country'
import * as countryPermission from '@/services/countryPermission'

export default {
    ...vaccine,
    ...vaccineInventory,
    ...vaccineWithdrawal,
    ...user,
    ...userVaccine,
    ...country,
    ...countryPermission,
}