import FitsService from '../src/index.js'

const sdk = new FitsService({
  customer: 'YOUR_CUSTOMER',
  username: 'YOUR_USERNAME',
  password: 'YOUR_PASSWORD',
  baseURL: 'https://api.example.com',
})

async function run() {
  console.log('\n=== FitsService SDK Test ===\n')

  // 1. Auth
  console.log('[1] Auth...')
  const auth = await sdk.Auth()
  console.log('   status  :', auth.status)
  console.log('   message :', auth.message)
  console.log('   token   :', auth.data.access_token)
  console.log('   expires :', auth.data.expires_in)

  // 2. findQuery
  console.log('\n[2] findQuery...')
  const single = await sdk.findQuery({
    product: 'YOUR_PRODUCT',
    operation_no: 'YOUR_OPERATION',
    parameters: {},
  })
  console.log('   status  :', single.status)
  console.log('   message :', single.message)
  console.log('   data    :', JSON.stringify(single.data, null, 2))

  // 3. findQueryList
  console.log('\n[3] findQueryList...')
  const list = await sdk.findQueryList({
    product: 'YOUR_PRODUCT',
    operation_no: 'YOUR_OPERATION_LIST',
    parameters: {},
  })
  console.log('   status  :', list.status)
  console.log('   message :', list.message)
  console.log('   count   :', list.data.length)
  console.log('   data    :', JSON.stringify(list.data, null, 2))

  console.log('\n=== Done ===\n')
}

run().catch((err) => {
  console.error('\n[ERROR]', err)
  process.exit(1)
})
