import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">
        {/* Hero Section */}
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
            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                แอปพรีเมียม
              </h3>
              <p className="text-gray-600">
                YouTube Premium, Spotify, Canva Pro
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-bold mb-2 text-gray-900">เติมเกม</h3>
              <p className="text-gray-600">ROV, PUBG, Free Fire, Valorant</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow">
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                บัตรของขวัญ
              </h3>
              <p className="text-gray-600">
                Steam Wallet, Google Play, Apple Gift Card
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
