type ProductCardProps = {
  name: string;
  price: number;
  category: string;
};

export default function ProductCard({
  name,
  price,
  category,
}: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="h-40 bg-gray-200 rounded-lg mb-4"></div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>

      <p className="text-gray-600 mb-2">{category}</p>

      <p className="text-blue-600 font-bold text-lg mb-4">฿{price}</p>

      <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
        ซื้อสินค้า
      </button>
    </div>
  );
}
