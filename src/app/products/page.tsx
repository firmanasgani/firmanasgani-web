import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Firman Maulana",
  description: "Explore and play browser games by Firman Maulana.",
};

const products = [
  {
    name: "Tetris",
    description: "Stack falling blocks, clear lines, and aim for a new high score.",
    href: "https://tetris.firmanasgani.id/",
  },
  {
    name: "Pinball",
    description: "Launch the ball, control the flippers, and hit bonus targets in a retro arcade game.",
    href: "https://pinball.firmanasgani.id/",
  },
  {
    name: "Lunar Rift",
    description: "Battle through three sectors and defeat bosses in a retro side-scrolling space shooter.",
    href: "https://lunar-rift.firmanasgani.id/",
  },
];

export default function ProductsPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center gap-8 px-6 py-12">
      <div>
        <h1 className="text-4xl font-bold">My Products</h1>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.name}
            className="flex flex-col rounded-xl bg-white p-6 text-gray-800 shadow-lg"
          >
            <h2 className="mb-3 text-2xl font-bold">{product.name}</h2>
            <p className="mb-6 text-gray-700">{product.description}</p>
            <a
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto self-start rounded-lg bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700"
              aria-label={`Play ${product.name} (opens in a new tab)`}
            >
              Play Now →
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
