export default function Registry() {
  const registries = [
    {
      name: "Amazon",
      description: "Home essentials and wish list items",
      url: "https://www.amazon.com",
      icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
    },
    {
      name: "Target",
      description: "Kitchen and home decor",
      url: "https://www.target.com",
      icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z",
    },
    {
      name: "Bed Bath & Beyond",
      description: "Bedding and bath essentials",
      url: "https://www.bedbathandbeyond.com",
      icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
          Wedding Registry
        </h1>
        <p className="text-lg sm:text-xl text-center text-gray-600 mb-8 sm:mb-12">
          Your presence is the greatest gift, but if you wish to bless us, here are our registries
        </p>

        <div className="space-y-6 sm:space-y-8">
          {registries.map((registry, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 sm:p-8 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0 w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <svg
                      className="w-6 h-6 sm:w-8 sm:h-8 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d={registry.icon}
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-2">
                      {registry.name}
                    </h2>
                    <p className="text-sm sm:text-base text-gray-600">
                      {registry.description}
                    </p>
                  </div>
                </div>
                <a
                  href={registry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition-colors whitespace-nowrap"
                >
                  View Registry
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Monetary Gift Section */}
        <div className="mt-8 sm:mt-12 bg-white rounded-lg shadow-md p-6 sm:p-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full mb-4 sm:mb-6">
              <svg
                className="w-8 h-8 sm:w-10 sm:h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">
              Monetary Gifts
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto">
              If you prefer to give a monetary gift, you can send it via:
            </p>
            <div className="space-y-2 sm:space-y-3 text-sm sm:text-base text-gray-700">
              <p>
                <span className="font-medium">Venmo:</span> @YourVenmoHandle
              </p>
              <p>
                <span className="font-medium">Zelle:</span> your.email@example.com
              </p>
              <p>
                <span className="font-medium">PayPal:</span> your.email@example.com
              </p>
            </div>
          </div>
        </div>

        {/* Thank You Note */}
        <div className="mt-8 sm:mt-12 text-center bg-white rounded-lg shadow-md p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">
            Thank You!
          </h3>
          <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We are so grateful for your love and support as we begin this new chapter.
            Your presence at our wedding is the greatest gift of all. If you choose to
            honor us with a gift, we are truly thankful.
          </p>
        </div>
      </div>
    </div>
  );
}
