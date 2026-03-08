export default function FeaturedProducts() {
  return (
    <section className="px-10 py-20">
      <h3 className="text-3xl font-bold mb-10">Featured Drop</h3>

      <div className="grid grid-cols-3 gap-8">

        <div className="bg-gray-900 p-6 rounded">
          <div className="h-64 bg-gray-800 mb-4 rounded"></div>
          <h4 className="text-xl font-semibold">TopForm Performance Tee</h4>
          <p className="text-gray-400">$35</p>
        </div>

        <div className="bg-gray-900 p-6 rounded">
          <div className="h-64 bg-gray-800 mb-4 rounded"></div>
          <h4 className="text-xl font-semibold">TopForm Training Shorts</h4>
          <p className="text-gray-400">$40</p>
        </div>

        <div className="bg-gray-900 p-6 rounded">
          <div className="h-64 bg-gray-800 mb-4 rounded"></div>
          <h4 className="text-xl font-semibold">TopForm Hoodie</h4>
          <p className="text-gray-400">$60</p>
        </div>

      </div>
    </section>
  );
}