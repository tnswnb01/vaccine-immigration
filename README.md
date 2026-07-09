# Vaccine Immigration

A blockchain-based vaccine passport & immigration permission dApp.

- **`vaccine-contract-main/`** — Solidity smart contracts (Truffle + OpenZeppelin) for Users, Vaccines, Countries, vaccine withdrawal/inventory, and country entry permissions.
- **`vaccine-frontend-main/`** — Nuxt 2 + Vuetify + web3.js frontend that talks to the contracts via MetaMask.

## Features

- Admin panel (owner-only wallet) to manage Users, Vaccines, Countries and country entry permissions
- Immigration map: click a country to check whether a selected visitor's vaccination record grants entry permission
- Users are linked to a wallet address on-chain — a user can connect their own wallet and see a **"My Passport"** shortcut to their own vaccination record
- **Download Certificate**: export a user's vaccination record as a PDF from their passport page

## Prerequisites

- [Node.js](https://nodejs.org/) (tested on v22; Node 17+ requires the `--openssl-legacy-provider` flag shown below because this project uses webpack 4)
- [Yarn](https://yarnpkg.com/)
- [MetaMask](https://metamask.io/) browser extension
- Truffle and Ganache — installed as project devDependencies (see below), no global install required

## 1. Install dependencies

```bash
cd vaccine-contract-main
yarn install

cd ../vaccine-frontend-main
yarn install
```

## 2. Start a local blockchain (Ganache)

```bash
cd vaccine-contract-main
npx ganache -p 8545 --deterministic
```

Leave this running. `--deterministic` gives you the same accounts/private keys every time, which is convenient for testing.

## 3. Deploy the smart contracts

In a new terminal:

```bash
cd vaccine-contract-main
npx truffle migrate --reset
```

This compiles and deploys `Migrations`, `VaccineHelper`, `UserHelper`, and `CountryHelper`, and seeds them with sample vaccines, users and countries (see `migrations/`).

Copy the **contract addresses** printed in the migration output (`VaccineHelper`, `UserHelper`, `CountryHelper`) into `vaccine-frontend-main/config/contract.js`:

```js
export default {
    VACCINE_ADDRESS: '<VaccineHelper address>',
    USER_ADDRESS: '<UserHelper address>',
    COUNTRY_ADDRESS: '<CountryHelper address>',
    OWNERS: [
        '<deployer account address, i.e. Ganache account (0)>',
    ]
}
```

Then copy the freshly compiled ABIs into the frontend:

```bash
cp vaccine-contract-main/build/contracts/*.json vaccine-frontend-main/assets/contracts/
```

> Re-run this step (migrate + copy addresses/ABIs) any time you change a `.sol` file or reset Ganache — addresses change on every fresh deploy.

## 4. Run the frontend

```bash
cd vaccine-frontend-main
NODE_OPTIONS=--openssl-legacy-provider npx nuxt dev
```

Open [http://localhost:3000](http://localhost:3000).

(On Windows PowerShell: `$env:NODE_OPTIONS="--openssl-legacy-provider"; npx nuxt dev`)

## 5. Configure MetaMask

1. Add a custom network:
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `1337`
2. Import an account using one of the private keys Ganache printed on startup (account `(0)` is the contract owner/admin; import it to access the admin panel).
3. Connect your wallet on the site (top-right **Connect** button).

To try the self-service "My Passport" flow, import the private key for one of the seeded users' wallets instead (see `migrations/3_user_migration.js` — by default this is Ganache accounts `(1)` and `(2)`), connect that account, and click **My Passport** in the navbar.

## Troubleshooting

- **`error:0308010C:digital envelope routines::unsupported`** — you're on Node 17+; make sure `NODE_OPTIONS=--openssl-legacy-provider` is set before running `nuxt dev`.
- **"Returned values aren't valid, did it run Out of Gas?"** — usually means MetaMask is connected to the wrong network, or the contract addresses in `config/contract.js` don't match what's currently deployed on your Ganache instance (redeploy and re-copy addresses/ABIs).
- **"You are not allowed here"** on Users/Vaccines/Countries pages — the connected wallet isn't in the `OWNERS` list in `config/contract.js`.
