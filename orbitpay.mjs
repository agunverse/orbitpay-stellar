import * as StellarSdk from "@stellar/stellar-sdk";
const server = new StellarSdk.Horizon.Server("https://horizon-testnet.stellar.org");
async function fund(pub){ const r=await fetch(`https://friendbot.stellar.org?addr=${pub}`); if(!r.ok) throw new Error("friendbot "+r.status); }
const payer=StellarSdk.Keypair.random(), merchant=StellarSdk.Keypair.random();
console.log("payer",payer.publicKey()); console.log("merchant",merchant.publicKey());
await fund(payer.publicKey()); await fund(merchant.publicKey());
const acct=await server.loadAccount(payer.publicKey());
const invoice="ORBIT-"+Date.now().toString(36).toUpperCase();
const tx=new StellarSdk.TransactionBuilder(acct,{fee:StellarSdk.BASE_FEE,networkPassphrase:StellarSdk.Networks.TESTNET})
 .addOperation(StellarSdk.Operation.payment({destination:merchant.publicKey(),asset:StellarSdk.Asset.native(),amount:"1.25"}))
 .addMemo(StellarSdk.Memo.text(invoice)).setTimeout(60).build();
tx.sign(payer);
const res=await server.submitTransaction(tx);
console.log("invoice",invoice); console.log("tx",res.hash); console.log("ledger",res.ledger);
const bal=await server.loadAccount(merchant.publicKey());
console.log("merchant XLM",bal.balances.find(b=>b.asset_type==="native").balance);
