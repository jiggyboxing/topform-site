export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
      <h1 className="text-2xl font-bold">TOPFORM</h1>

      <div className="flex gap-6">
        <a href="#">Shop</a>
        <a href="#">Athletes</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
}