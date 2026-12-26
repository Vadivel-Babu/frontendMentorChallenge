import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="text-black flex gap-5 capitalize">
      <Link href="/">home</Link>
      <Link href="/about">about</Link>
      <Link href="/contact">contact</Link>
      <Link href="/products">products</Link>
    </nav>
  );
};

export default Navbar;
