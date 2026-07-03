import Link from "next/link";

const Navbar = () => (
  <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
    <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
      Gift Aura
    </Link>
    <div className="flex items-center gap-6 text-sm text-slate-700">
      <Link href="/products" className="transition hover:text-slate-900">
        Products
      </Link>
      <Link href="/cart" className="transition hover:text-slate-900">
        Cart
      </Link>
      <Link href="/account" className="transition hover:text-slate-900">
        Account
      </Link>
    </div>
  </nav>
);

export default Navbar;
