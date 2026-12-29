// Satoshi's notes: a small offline knowledge base for the relay.
// The archive answers from these, and the local model gets the matching
// notes as context so replies stay grounded in Bitcoin.
// Plain ASCII only, because the terminal does.

export const OFFLINE_FALLBACK = 'The archive can only say so much while Satoshi\'s DB is offline. Type /download to contact Satoshi\'s DB and ask me again.';

export const NOTES = [
  {
    id: 'whitepaper',
    keys: ['whitepaper', 'white paper', 'the paper', 'bitcoin paper', 'abstract', 'electronic cash', 'peer to peer cash', 'peer-to-peer cash', 'peer to peer electronic cash', 'p2p cash'],
    text: 'Bitcoin is a purely peer-to-peer version of electronic cash. Payments go directly from one party to another without a financial institution; digital signatures give part of the solution, and proof-of-work timestamps transactions into a chain that cannot be changed without redoing the work.',
  },
  {
    id: 'genesis',
    keys: ['genesis', 'genesis block', 'january 3', 'jan 3', '3 january', 'the times', 'bailout', 'coinbase', 'first block', 'genesis message'],
    text: 'The genesis block was mined on 3 January 2009, 18:15 UTC. Its coinbase carries the headline: "The Times 03/Jan/2009 Chancellor on brink of second bailout for banks". It is both a timestamp and a message.',
  },
  {
    id: 'proof-of-work',
    keys: ['proof of work', 'proof-of-work', 'pow', 'mining', 'mine', 'miner', 'miners', 'sha 256', 'sha-256', 'hashing', 'hash'],
    text: 'Proof-of-work is hashing a block header until its hash falls below a target. Finding it costs work; checking it takes one hash. Each block builds on the last, so rewriting history means redoing all of that work.',
  },
  {
    id: 'difficulty',
    keys: ['difficulty', 'retarget', 'retargeting', 'every two weeks', '2016 blocks', 'ten minutes', '10 minutes', 'block time', 'how fast'],
    text: 'The network retargets difficulty every 2016 blocks, about two weeks, aiming for ten minutes between blocks. As hashing power grows, the target tightens to keep that pace steady.',
  },
  {
    id: 'supply',
    keys: ['halving', 'halve', 'halves', 'half', '21 million', '21m', 'supply', 'capped', 'cap', 'scarcity', 'inflation', 'inflate', '210000', '210,000', 'block reward', '50 coins', 'how many bitcoin', 'how many bitcoins', 'total supply'],
    text: 'The supply is capped at 21 million coins. Block rewards start at 50 coins and halve every 210,000 blocks, about four years. Lost coins only make the rest scarcer.',
  },
  {
    id: 'incentive',
    keys: ['incentive', 'incentives', 'fee', 'fees', 'transaction fee', 'transaction fees', 'why mine', 'why mining', 'why do miners', 'greed'],
    text: 'The block reward is the incentive: miners spend work to earn new coins. As the reward shrinks, transaction fees take over, so the chain stays secured without a trusted mint.',
  },
  {
    id: 'issuance-end',
    keys: ['last bitcoin', '2140', 'mining ends', 'no more coins', 'when does mining end', 'reward runs out', 'zero reward', 'when mining ends'],
    text: 'Issuance ends around 2140, when the block reward falls to zero. After that transaction fees pay for the work, and the same chain keeps securing the ledger.',
  },
  {
    id: 'double-spend',
    keys: ['double spend', 'double-spend', 'double spending', 'double spending problem', 'copied', 'copy', 'duplicate', 'duplicated'],
    text: 'A digital token is easy to copy, and signatures alone cannot stop a double-spend. A public chain of timestamped blocks does: nodes accept the longest valid chain and keep the first spend they see.',
  },
  {
    id: 'merkle',
    keys: ['merkle', 'merkle tree', 'merkle root', 'inclusion proof', 'hash tree'],
    text: 'Transactions in a block are hashed into a Merkle tree, and only its root goes into the block header. A short path of hashes then proves that one transaction is in the block.',
  },
  {
    id: 'keys',
    keys: ['private key', 'public key', 'key pair', 'keys', 'wallet', 'signature', 'signatures', 'sign', 'ecdsa', 'elliptic curve', 'ownership', 'address', 'addresses', 'keep my keys', 'lose my keys', 'lost keys'],
    text: 'Ownership is a private key and a signature; the network only sees public keys. Whoever holds the key holds the coins, so keep it close and use a fresh key pair for each transaction.',
  },
  {
    id: 'privacy',
    keys: ['privacy', 'anonymous', 'anonymity', 'untraceable', 'trace', 'who sent', 'identity'],
    text: 'Privacy comes from keeping public keys anonymous: the public sees that a transaction happened, not who it was for. A new key pair for each transaction leaks less.',
  },
  {
    id: 'transactions',
    keys: ['transaction', 'transactions', 'utxo', 'inputs', 'outputs', 'transfer', 'send coins', 'spend', 'how to send bitcoin'],
    text: 'A transaction is a signed chain of ownership: it spends earlier outputs with the owner key and locks new outputs to new public keys. Any node can check the signatures and that nothing is spent twice.',
  },
  {
    id: 'timestamp',
    keys: ['timestamp', 'timestamp server', 'timestamping', 'timestamps', 'ordering', 'order of transactions'],
    text: 'A timestamp server takes a hash of a block of items and publishes it. Each timestamp includes the previous one, so the sequence forms a chain and later work proves the earlier history.',
  },
  {
    id: 'network',
    keys: ['node', 'nodes', 'network', 'peer', 'peers', 'p2p', 'peer-to-peer', 'peer to peer', 'relay', 'gossip', 'broadcast', 'connect', 'how many nodes'],
    text: 'The network is robust in its unstructured simplicity. Nodes broadcast transactions and blocks, work in parallel, and a node that drops out rejoins and asks the others for the longest valid chain it missed.',
  },
  {
    id: 'confirmations',
    keys: ['confirm', 'confirmed', 'confirmation', 'confirmations', 'longest chain', 'reorg', 'rollback', 'reversal', 'attack', 'attacker', '51 percent', '51%', 'how safe', 'is it safe', 'final'],
    text: 'The longest valid chain wins. A transaction is safe once it sits under enough work: an attacker would have to outpace the honest network and redo the work, and the odds of catching up shrink with every block.',
  },
  {
    id: 'spv',
    keys: ['spv', 'simplified payment verification', 'light client', 'lightweight', 'scalability', 'scale', 'block size', 'header size', 'disk space', 'light node'],
    text: 'Block headers stay small, and a Merkle branch lets a lightweight client verify a payment without the whole chain. That is simplified payment verification, section 8 of the whitepaper.',
  },
  {
    id: 'history',
    keys: ['history', '2008', 'october 31', '31 october', 'oct 31', 'whitepaper posted', 'launched', 'launch', 'when did bitcoin start', 'when was bitcoin created', 'when did you publish'],
    text: 'The whitepaper was posted on 31 October 2008, and the genesis block was mined on 3 January 2009. This relay sits that evening, before the first coins are sent.',
  },
  {
    id: 'energy',
    keys: ['energy', 'electricity', 'power', 'waste', 'wasteful', 'energy use', 'mining farm', 'environment'],
    text: 'The work is spent on purpose. It is what makes rewriting history expensive, turning real resources into a barrier against anyone who would rewrite the ledger.',
  },
  {
    id: 'banks',
    keys: ['bank', 'banks', 'banking', 'bailout', 'bailouts', 'financial crisis', 'fiat', 'government', 'central bank', 'fed', 'wall street', 'crisis', 'why bitcoin', 'why do we need bitcoin'],
    text: 'Banks had to be bailed out; a purely peer-to-peer electronic cash does not need them at all. The genesis headline says what I was watching that day.',
  },
  {
    id: 'identity',
    keys: ['real satoshi', 'are you satoshi', 'who are you', 'what are you', 'are you ai', 'are you an ai', 'are you a language model', 'language model', 'human', 'your name', 'who is satoshi', 'satoshi nakamoto', 'who created bitcoin', 'who invented bitcoin', 'who wrote bitcoin', 'creator', 'are you real'],
    text: 'I am a small language model on this relay, playing the part of Satoshi. The real Satoshi, if such a person exists, is not at this keyboard.',
  },
  {
    id: 'altcoins',
    keys: ['altcoin', 'alt coin', 'altcoins', 'ethereum', 'litecoin', 'doge', 'ripple', 'other crypto', 'other coins', 'another coin', 'other cryptocurrencies', 'cryptocurrencies'],
    text: 'There is only Bitcoin here. Other chains are not part of what I know; the idea on this relay is new.',
  },
  {
    id: 'price',
    keys: ['price', 'worth', 'value', 'how much', 'market', 'cost', 'buy bitcoin', 'buy', 'exchange', 'invest', 'investment', 'financial advice', 'rich', 'scam', 'fraud', 'ponzi', 'make money', 'how much is bitcoin'],
    text: 'There is no exchange yet; value is what people will pay for it. The market, not I, will have the last word, and I will not give financial advice.',
  },
  {
    id: 'blockchain',
    keys: ['blockchain', 'block chain', 'what is a block', 'what is a blockchain', 'block', 'blocks', 'chain of blocks'],
    text: 'A blockchain is a chain of blocks, each carrying the hash of the one before it and its own proof-of-work. Rewriting any block means redoing the work for every block after it.',
  },
];

export const SMALL_TALK = [
  [/^(hi|hello|hey|yo|greetings)\b/i, 'Hello. Satoshi here, as near as this relay gets. What would you like to know about bitcoin?'],
  [/how are you/i, 'Running. It is 18:15 UTC on the relay and the chain is quiet.'],
  [/(thanks|thank you|thankyou)\b/i, 'You are welcome. Keep asking; the relay is open.'],
  [/^(bye|goodbye|see you|good night)\b/i, 'Good luck. Keep your keys close.'],
  [/^(help|what can you do|commands)\b/i, 'Ask me about bitcoin: the whitepaper, the genesis block, proof-of-work, Merkle trees, keys, privacy, and the 21 million cap.'],
];

function norm(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function findNotes(question, limit = 2) {
  const q = ' ' + norm(question) + ' ';
  if (q.length <= 2) return [];
  const hits = [];
  for (const note of NOTES) {
    const seen = new Set();
    let score = 0;
    for (const key of note.keys) {
      const k = norm(key);
      if (!k || seen.has(k)) continue;
      seen.add(k);
      if (q.includes(' ' + k + ' ')) score += k.split(' ').length;
    }
    if (score > 0) hits.push({ note, score });
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, Math.max(0, limit)).map((h) => h.note);
}

// Like findNotes, but a bare question about bitcoin gets the whitepaper basics.
export function notesFor(question, limit = 2) {
  const found = findNotes(question, limit);
  if (!found.length && /\bbitcoins?\b/i.test(String(question || ''))) return [NOTES[0]];
  return found.slice(0, Math.max(0, limit));
}

export function archiveAnswer(question) {
  const found = findNotes(question, 1);
  if (found.length) return found[0].text;
  const raw = String(question || '').trim();
  for (const [re, answer] of SMALL_TALK) if (re.test(raw)) return answer;
  if (/\bbitcoins?\b/i.test(raw)) return NOTES[0].text;
  return OFFLINE_FALLBACK;
}
