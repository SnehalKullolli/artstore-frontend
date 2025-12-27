// ======================= pages/Policies.jsx =======================

export default function ShippingPolicies() {
  return (
    <div className="min-h-screen bg-white py-20 px-6 md:px-24">

      {/* PAGE TITLE */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 font-['Playfair_Display'] tracking-wide">
          Shipping Policies
        </h2>
        <p className="text-gray-600 mt-4 text-lg font-['Inter']">
          Clear and transparent shipping guidelines for a smooth experience.
        </p>
      </div>

      {/* CONTENT WRAPPER */}
      <div className="max-w-5xl mx-auto space-y-12">

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            📦 Order Processing Time
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
            All paintings are carefully packed and shipped within 
            <strong> 3–5 business days</strong> after receiving your order.
            Custom artwork may require additional time based on size and detail.
          </p>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            🌍 Shipping Locations
          </h3>
          <p className="text-gray-700 font-['Inter'] text-lg">
            I currently ship paintings to:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-gray-700 text-lg font-['Inter']">
            <li>All states within India</li>
            <li>International delivery to select countries</li>
          </ul>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            🚚 Delivery Time
          </h3>
          <p className="text-gray-700 font-['Inter'] text-lg">
            Estimated delivery time varies based on location:
          </p>
          <ul className="list-disc pl-6 mt-3 space-y-1 text-gray-700 text-lg font-['Inter']">
            <li><strong>Within India:</strong> 5–10 business days</li>
            <li><strong>International:</strong> 10–21 business days</li>
          </ul>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            💳 Shipping Charges
          </h3>
          <p className="text-gray-700 leading-relaxed text-lg font-['Inter']">
            Shipping fees depend on the weight, dimensions, and destination
            of the artwork. The final charges will be displayed during checkout.
          </p>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            🎨 Packaging & Protection
          </h3>
          <p className="text-gray-700 text-lg font-['Inter']">
            Every painting is packaged with the utmost care to ensure safe arrival:
          </p>
          <ul className="list-disc pl-6 mt-3 text-lg space-y-1 text-gray-700 font-['Inter']">
            <li>Multiple layers of bubble wrap</li>
            <li>Rigid protective boxes or tubes</li>
            <li>Water-resistant covering for weather safety</li>
          </ul>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            ❗ Delays & Tracking
          </h3>
          <p className="text-gray-700 text-lg font-['Inter'] leading-relaxed">
            Once shipped, you will receive a tracking number via email.  
            Delivery delays may occur due to courier issues or customs checks.  
            I will keep you updated if any issues arise.
          </p>
        </section>

        {/* SECTION BLOCK */}
        <section className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-2xl font-semibold mb-4 font-['Playfair_Display'] text-gray-900">
            📬 Wrong Address or Failed Delivery
          </h3>
          <p className="text-gray-700 text-lg font-['Inter'] leading-relaxed">
            If the order cannot be delivered due to an incorrect address
            or unavailability of the customer, the buyer will be responsible
            for reshipping charges.
          </p>
        </section>

      </div>
    </div>
  );
}
