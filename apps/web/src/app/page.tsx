import CategoryCard from "@/components/CategoryCard";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const categories = [
    {
      title: "แอปพรีเมียม",
      description: "YouTube Premium, Spotify, Canva Pro",
    },
    {
      title: "เติมเกม",
      description: "ROV, PUBG, Free Fire, Valorant",
    },
    {
      title: "บัตรของขวัญ",
      description: "Steam Wallet, Google Play, Apple Gift Card",
    },
  ];
  const products = [
    {
      name: "YouTube Premium 1 เดือน",
      price: 89,
      category: "App Premium",
    },
    {
      name: "Spotify Premium 1 เดือน",
      price: 79,
      category: "App Premium",
    },
    {
      name: "ROV 300 Voucher",
      price: 95,
      category: "Game Top-up",
    },
  ];
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">
        <section className="bg-blue-600 text-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="text-5xl font-bold mb-4">A01 Digital Product</h1>
            <p className="text-xl">App Premium • Game Top-up • Gift Card</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">
            หมวดหมู่สินค้า
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
                title={category.title}
                description={category.description}
              />
            ))}
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">สินค้าแนะนำ</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.name}
                name={product.name}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
