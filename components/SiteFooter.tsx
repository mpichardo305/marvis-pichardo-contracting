export default function SiteFooter() {
  return (
  <footer className="bg-gray-900 text-white py-12">
    <div className="container mx-auto px-4">
      <div className="grid gap-8 text-center sm:grid-cols-3 sm:text-left">
        <div>
          <p className="font-semibold">Clever Builders LLC</p>
          <p className="text-sm text-gray-300">Certified General Contractor</p>
          <p className="text-sm text-gray-300">License No. CGC1538203</p>
        </div>
        <div>
          <p className="font-semibold">Service Area</p>
          <p className="text-sm text-gray-300">
            Naples, Marco Island, Bonita Springs, Immokalee, and all of Collier County, Florida
          </p>
          <p className="text-sm text-gray-300">Service-area business. We come to you.</p>
        </div>
        <div>
          <p className="font-semibold">Contact</p>
          <p className="text-sm text-gray-300">
            <a href="tel:239-200-1991" className="hover:underline">
              (239) 200-1991
            </a>
          </p>
          <p className="mt-2 text-sm text-gray-300">By appointment</p>
          <p className="text-sm text-gray-300">Calls answered 8am to 8pm, seven days a week</p>
        </div>
      </div>
      <p className="mt-8 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Clever Builders LLC. All rights reserved.
      </p>
    </div>
  </footer>
  )
}
