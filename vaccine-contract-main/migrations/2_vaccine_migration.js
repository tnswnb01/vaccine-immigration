const VaccineFactory = artifacts.require('VaccineFactory')
const VaccineInventory = artifacts.require('VaccineInventory')
const VaccineWithdrawal = artifacts.require('VaccineWithdrawal')
const VaccineHelper = artifacts.require('VaccineHelper')

module.exports = async function(deployer) {
    // await deployer.deploy(VaccineFactory)
    // const vaccineFactoryInstance = await VaccineFactory.deployed()

    // await deployer.deploy(VaccineInventory)
    // const vaccineInventoryInstance = await VaccineInventory.deployed()

    // await deployer.deploy(VaccineWithdrawal)
    // const vaccineWithdrawalInstance = await VaccineWithdrawal.deployed()

    await deployer.deploy(VaccineHelper)
    const vaccineHelperInstance = await VaccineHelper.deployed()

    await vaccineHelperInstance.mintVaccine('Pfizer-BioNtech', 'pfizer', 'Pfizer-BioNtech', 'pfizer', true)
    await vaccineHelperInstance.mintVaccine('Moderna', 'moderna', 'Moderna', 'moderna', true)
    await vaccineHelperInstance.mintVaccine('AstraZeneca', 'astrazeneca', 'AstraZeneca', 'astrazeneca', true)
    await vaccineHelperInstance.mintVaccine('Johnson & Johnson', 'johnson', 'Johnson & Johnson', 'johnson', true)
    await vaccineHelperInstance.mintVaccine('Sputnik V', 'sputnik-v', 'Sputnik V', 'sputnik-v', true)
    await vaccineHelperInstance.mintVaccine('Novavax', 'novavax', 'Novavax', 'novavax', true)
    await vaccineHelperInstance.mintVaccine('Sinovac', 'sinovac', 'Sinovac', 'sinovac', true)
    await vaccineHelperInstance.mintVaccine('Sinopharm', 'sinopharm', 'Sinopharm', 'sinopharm', true)


    await vaccineHelperInstance.mintInventory('0', 'EH9899', 'BHMC', 10000)
    await vaccineHelperInstance.mintInventory('0', 'EL0142', 'SF Stadium', 3500)
    await vaccineHelperInstance.mintInventory('0', 'EK5736', 'ALH-HR', 3500)
    await vaccineHelperInstance.mintInventory('1', 'EY4558', 'ALH-HR', 500)

    await vaccineHelperInstance.withdraw('0', '0', 1)
    await vaccineHelperInstance.withdraw('0', '0', 2500)
    await vaccineHelperInstance.withdraw('1', '3', 50)
    await vaccineHelperInstance.withdraw('1', '2', 50)
}
