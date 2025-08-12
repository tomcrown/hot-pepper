import { useState } from "react";
import hotPepperImg from "./assets/hot-pepper.jpg";
import { FaXTwitter, FaTwitter, FaTelegram } from "react-icons/fa6";

type TokenDetails = {
  name: string;
  symbol: string;
  blockchain: string;
  totalSupply: string;
  decimals: string;
  contractAddress: string;
};

const PLACEHOLDERS: TokenDetails = {
  name: "Hot Pepper",
  symbol: "$PEPPER",
  blockchain: "Sui",
  totalSupply: "TBD",
  decimals: "TBD",
  contractAddress: "TBD",
};

export default function App() {
  const [t] = useState<TokenDetails>(PLACEHOLDERS);
  const buyLink = `https://swap.example/swap?outputCurrency=${t.contractAddress}`; // replace with real swap URL

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-700 via-orange-500 to-yellow-400 text-white antialiased">
      {/* NAV */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl overflow-hidden shadow-2xl ring-2 ring-white/20 bg-white/5">
            <img src={hotPepperImg} alt="Hot Pepper" className="object-cover w-full h-full" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight">🔥 Hot Pepper</h1>
            <p className="text-xs text-white/80">The spiciest memecoin on Sui</p>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-3 justify-center sm:justify-end">
          <a
            href="#how-to-buy"
            className="text-sm px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 transition"
            aria-label="How to buy"
          >
            How to Buy
          </a>

          <a
            href={buyLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-black/80 text-amber-400 font-bold px-4 py-2 rounded-2xl shadow-lg hover:scale-105 transition-transform"
            aria-label="Buy Hot Pepper"
          >
            🔥 Buy $PEPPER
          </a>
        </nav>
      </header>

      {/* HERO */}
      <main className="max-w-7xl mx-auto px-6 pb-20 scroll-smooth">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-6">
          <div className="space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-lg">
              Hot Pepper
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-xl">
              Bringing the heat to the Sui blockchain. A chaotic, meme-powered token for the spicy-hearted.
              Stake, meme, and flex your flame. 🔥
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href={buyLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-amber-400 text-black px-8 py-4 w-full sm:w-auto rounded-full font-extrabold shadow-2xl hover:brightness-95 transition"
              >
                🔥 Buy $PEPPER
              </a>
            </div>

            <div className="mt-2 flex flex-wrap gap-4 text-2xl justify-center sm:justify-start">
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-amber-400 text-black px-6 py-3 rounded-full font-extrabold shadow-2xl hover:brightness-95 transition"
              >
                <FaXTwitter />
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-amber-400 text-black px-6 py-3 rounded-full font-extrabold shadow-2xl hover:brightness-95 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-amber-400 text-black px-6 py-3 rounded-full font-extrabold shadow-2xl hover:brightness-95 transition"
              >
                <FaTelegram />
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative w-full max-w-[360px] aspect-square md:max-w-[480px] rounded-3xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-black/10 pointer-events-none" />
              <img
                src={hotPepperImg}
                alt="Hot Pepper Mascot"
                className="object-cover w-full h-full transform transition-transform hover:scale-105"
              />

              {/* Decorative spicy rings */}
              <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full opacity-30 bg-amber-300 blur-xl animate-pulse"></div>
              <div className="absolute -right-8 -bottom-8 w-56 h-56 rounded-full opacity-20 bg-red-600 blur-2xl"></div>
            </div>
          </div>
        </section>

        {/* DETAILS + HOW TO BUY */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-1 lg:col-span-2 bg-gradient-to-br from-white/6 to-white/3 rounded-2xl p-6 backdrop-blur-md shadow-lg border border-white/10">
            <h3 className="text-2xl font-bold mb-4">How to Buy Hot Pepper</h3>
            <ol id="how-to-buy" className="space-y-3 text-white/90 list-decimal list-inside ml-4">
              <li>Install a Sui-compatible wallet (e.g., Sui Wallet).</li>
              <li>Buy SUI on an exchange and deposit to your wallet.</li>
              <li>Open a trusted Sui DEX and paste the contract address below as the token to receive.</li>
              <li>
                Paste contract:{" "}
                <code className="bg-black/20 px-2 py-1 rounded ml-2 text-xs sm:text-sm">
                  {t.contractAddress}
                </code>
              </li>
              <li>Swap SUI → {t.symbol} and add token to your wallet using the same contract address.</li>
              <li>Save your receipt, meme responsibly, and have fun 🌶️</li>
            </ol>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buyLink}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 bg-amber-400 text-black font-bold rounded-2xl shadow-lg hover:scale-105 transition-transform"
              >
                🔥 Quick Swap
              </a>

              <button
                onClick={() => navigator.clipboard?.writeText(t.contractAddress)}
                className="px-5 py-3 bg-white/10 rounded-2xl hover:bg-white/20 transition"
              >
                Copy Contract
              </button>
            </div>
          </div>

          <aside className="bg-gradient-to-br from-white/5 to-white/3 rounded-2xl p-6 backdrop-blur-md shadow-lg border border-white/10">
            <h4 className="text-lg font-bold mb-4">Token Details</h4>
            <dl className="text-white/90 space-y-3">
              <div>
                <dt className="text-sm text-white/70">Name</dt>
                <dd className="font-semibold">{t.name}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Symbol</dt>
                <dd className="font-semibold">{t.symbol}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Blockchain</dt>
                <dd className="font-semibold">{t.blockchain}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Total supply</dt>
                <dd className="font-semibold">{t.totalSupply}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Decimals</dt>
                <dd className="font-semibold">{t.decimals}</dd>
              </div>
              <div>
                <dt className="text-sm text-white/70">Contract</dt>
                <dd className="font-mono text-xs sm:text-sm break-all">{t.contractAddress}</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* ROADMAP + COMMUNITY */}
        <section id="roadmap" className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 rounded-2xl p-6 backdrop-blur-md shadow-lg border border-white/10">
            <h3 className="text-2xl font-bold">Roadmap</h3>
            <ul className="mt-4 space-y-3 text-white/90">
              <li>• Phase 1 — Seed distribution & community seeding</li>
              <li>• Phase 2 — Meme contests & liquidity launch</li>
              <li>• Phase 3 — NFT drop for top peppers</li>
              <li>• Phase 4 — Cross-chain spice expansion</li>
            </ul>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 backdrop-blur-md shadow-lg border border-white/10">
            <h3 className="text-2xl font-bold">Community & Links</h3>
            <div className="mt-4 grid gap-3">
              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                className="block text-white/90 hover:text-amber-200 underline"
              >
                X (Twitter): @HotPepperCoin
              </a>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                className="block text-white/90 hover:text-amber-200 underline"
              >
                Twitter: @HotPepperCoin
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="block text-white/90 hover:text-amber-200 underline"
              >
                Telegram: t.me/hotpepper
              </a>
              <a href="#" className="block text-white/90 hover:text-amber-200 underline">
                GitHub (SDK / docs)
              </a>
            </div>

            <div className="mt-6">
              <h4 className="text-sm text-white/80">Call to action</h4>
              <p className="text-white/90">
                Join the heat — buy a little $PEPPER, join the socials, and post your funniest pepper memes.
                The spiciest memes get rewards later!
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-white/70 py-8">
          <p>Hot Pepper © {new Date().getFullYear()}</p>
        </footer>
      </main>
    </div>
  );
}
