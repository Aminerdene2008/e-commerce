export const ProductCard = (props) => {
  const { product } = props;

  return (
    <div className="bg-white shadow rounded p-4">
      <img
        src={product.thumbnail}
        alt="Product"
        className="w-full h-40 object-cover rounded mb-4"
      />
      <h3 className="text-lg font-medium text-gray-800 line-clamp-1">
        {product.title}
      </h3>
      <p className="text-gray-500 text-sm line-clamp-2">
        {product.description}
      </p>
      <p className="text-blue-600 font-bold mt-2">${product.price}</p>
      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
        Add
      </button>
    </div>
  );
};
