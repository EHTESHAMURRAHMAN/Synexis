export const services = [
  {
    id: 'wallet',
    name: 'Crypto wallet',
    summary: 'Custodial and non-custodial wallets for iOS, Android and web, released under your own brand.',
    points: [
      ['Keys', 'BIP-39 and BIP-44 seed derivation, stored in the device secure enclave'],
      ['Networks', 'Ethereum, BNB Chain, Polygon, Tron, Solana and Bitcoin'],
      ['Connections', 'In-app dApp browser with EIP-1193 and WalletConnect'],
      ['Activity', 'Token detection, swaps, and full send and receive history']
    ]
  },
  {
    id: 'exchange',
    name: 'Centralized and decentralized crypto exchange',
    summary: 'Spot and futures trading on an order book you control, or an on-chain exchange where users keep their keys.',
    points: [
      ['Matching', 'In-memory engine with limit, market and stop orders'],
      ['Futures', 'Isolated and cross margin, funding and liquidation'],
      ['Liquidity', 'Aggregation that routes unfilled orders to outside venues'],
      ['On-chain', 'AMM pools, routers and staking contracts for DEX builds']
    ]
  },
  {
    id: 'blockchain',
    name: 'Blockchain development',
    summary: 'Public chains, private ledgers and smart contracts, from the consensus design through to the block explorer.',
    points: [
      ['Chains', 'EVM-compatible layer 1 and layer 2 networks, and app chains'],
      ['Contracts', 'Tokens, vesting, staking, NFTs and governance in Solidity and Rust'],
      ['Infrastructure', 'Validator nodes, RPC gateways, indexers and explorers'],
      ['Testing', 'Unit, fuzz and invariant tests before any outside audit']
    ]
  },
  {
    id: 'commerce',
    name: 'E-commerce with crypto payment',
    summary: 'Online stores and checkout plugins that accept coins and stablecoins, then settle in the currency you choose.',
    points: [
      ['Checkout', 'QR code and wallet payment with a locked exchange rate'],
      ['Stores', 'WooCommerce and Shopify plugins, or a full custom storefront'],
      ['Settlement', 'Payouts in USDT, USDC or local currency through your provider'],
      ['Operations', 'Refunds, invoices, stock and order tracking in one admin']
    ]
  },
  {
    id: 'kyc',
    name: 'KYC solutions API',
    summary: 'One API that checks identity documents, matches the face to the person and screens the name.',
    points: [
      ['Documents', 'Passport, national ID and licence reading with tamper checks'],
      ['Face', 'Liveness detection and selfie-to-document matching'],
      ['Screening', 'Sanctions, politically exposed person and watchlist checks'],
      ['Delivery', 'REST API, mobile SDKs and signed webhooks']
    ]
  },
  {
    id: 'vault',
    name: 'Crypto vault for exchange',
    summary: 'Custody infrastructure for exchanges: deposit addresses, treasury sweeps and withdrawals behind an approval policy.',
    points: [
      ['Signing', 'MPC or multi-signature keys, so no single person can move funds'],
      ['Policy', 'Limits, allowlists and multi-level approval on every transfer'],
      ['Treasury', 'Automatic sweeps, gas refuelling and hot-to-cold balancing'],
      ['Ledger', 'Double-entry records reconciled against on-chain balances']
    ]
  },
  {
    id: 'cards',
    name: 'NFC and metal cards',
    summary: 'Branded metal and NFC cards that tap to pay, tap to sign or tap to share.',
    points: [
      ['Material', 'Stainless steel, brushed gold, matte black or hybrid metal'],
      ['Chip', 'NFC secure element for payment, access or cold wallet use'],
      ['Control', 'Freeze, limits and PIN from inside your own app'],
      ['Finish', 'Laser engraving, custom artwork and presentation packaging']
    ]
  }
]

export const panelNames = {
  wallet: 'Crypto wallet',
  exchange: 'Centralized & decentralized crypto exchange',
  blockchain: 'Blockchain development',
  commerce: 'E-commerce with crypto payment',
  kyc: 'KYC solutions API',
  vault: 'Crypto vault for exchange',
  cards: 'NFC & metal cards'
}

export const panelNotes = {
  wallet: 'iOS, Android and web',
  exchange: 'Spot, futures and DEX',
  blockchain: 'Chains and smart contracts',
  commerce: 'Checkout and storefronts',
  kyc: 'ID, face and screening',
  vault: 'Policy-based custody',
  cards: 'Tap to pay, sign or share'
}
