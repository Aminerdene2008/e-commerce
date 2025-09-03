export const Header = () => {
  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">MyShop</h1>
      <div className="relative">
        <button className="text-gray-600 hover:text-gray-800">🛒 Cart</button>
      </div>
    </header>
  );
};
