export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-vault-surface text-center">
      <p className="text-gray-500 mb-4">&copy; 2024 Mystic Vault. All rights reserved.</p>
      <div className="flex justify-center gap-6">
        <a href="#" className="hover:text-vault-accent">Discord</a>
        <a href="#" className="hover:text-vault-accent">Press Kit</a>
        <a href="#" className="hover:text-vault-accent">Twitter</a>
      </div>
    </footer>
  );
}