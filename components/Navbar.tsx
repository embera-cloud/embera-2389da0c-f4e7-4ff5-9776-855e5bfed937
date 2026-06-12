import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 p-6 flex justify-between items-center backdrop-blur-lg bg-black/20 border-b border-white/5">
      <div className="font-display text-2xl font-bold tracking-tighter">MYSTIC VAULT</div>
      <div className="flex gap-8 text-sm uppercase tracking-widest font-semibold">
        <Link href="/" className="hover:text-vault-accent transition-colors">Home</Link>
        <Link href="/about" className="hover:text-vault-accent transition-colors">Lore</Link>
        <Link href="/contact" className="hover:text-vault-accent transition-colors">Support</Link>
      </div>
    </nav>
  );
}