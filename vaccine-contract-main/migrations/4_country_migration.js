const CountryHelper = artifacts.require('CountryHelper')

const CountryJSON = require('./../assets/country.json')

module.exports = async function(deployer) {
    await deployer.deploy(CountryHelper)
    const countryHelperInstance = await CountryHelper.deployed()
    
    // CountryJSON.forEach(async(item, index) => {
    //     if(index > 5) return
    //     await countryHelperInstance.mintCountry(item.name, item.code, item.region, true)
    // })

    await countryHelperInstance.mintCountry('Thailand', 'TH', 'Asia', true)
    await countryHelperInstance.mintCountry('Japan', 'JP', 'Asia', true)
    await countryHelperInstance.mintCountry('Singapore', 'SG', 'Asia', true)
    await countryHelperInstance.mintCountry('South Korea', 'KR', 'Asia', true)
    await countryHelperInstance.mintCountry('Taiwan', 'TW', 'Asia', true)
    await countryHelperInstance.mintCountry('Chaina', 'CN', 'Asia', true)

    await countryHelperInstance.mintPermission('0', '0')
    await countryHelperInstance.mintPermission('0', '1')

    await countryHelperInstance.mintPermission('1', '0')
    await countryHelperInstance.mintPermission('1', '1')

    await countryHelperInstance.mintPermission('2', '0')
    await countryHelperInstance.mintPermission('2', '0')

}