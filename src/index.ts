import { ThorClient } from '@vechain/sdk-network'

const thor = ThorClient.at("https://testnet.vechain.org");

const block = await thor.blocks.getBlockCompressed(123456)

console.log(block)
