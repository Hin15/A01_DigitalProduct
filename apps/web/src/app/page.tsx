import CategoryCard from "@/components/CategoryCard";
import Navbar from "@/components/Navbar";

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
      </main>
    </>
  );
}
