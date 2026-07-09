const UserFactory = artifacts.require('UserFactory')
const UserVaccine = artifacts.require('UserVaccine')
const UserHelper = artifacts.require('UserHelper')

module.exports = async function(deployer, network, accounts) {
    await deployer.deploy(UserHelper)
    const userHelperInstance = await UserHelper.deployed()

    await userHelperInstance.mintUser('Chattiya', 'Nin-aim', '900395274', 'Thai', [], ['Ibuprofen'], true, accounts[1]);
    await userHelperInstance.mintUser('Kawkao', 'Toumoni', '900395274', 'Thai', [], [], true, accounts[2]);

    await userHelperInstance.inject('0', '0', '0', 'Kasetsart University', '900395274')
    await userHelperInstance.inject('0', '1', '2', 'Kasetsart University', '900395274')
}