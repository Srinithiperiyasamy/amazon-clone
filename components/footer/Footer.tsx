'use client';

const FOOTER_COLS = [
  {
    heading: 'Get to Know Us',
    links: ['About Amazon', 'Careers', 'Press Releases', 'Amazon Science'],
  },
  {
    heading: 'Connect with Us',
    links: ['Facebook', 'Twitter', 'Instagram'],
  },
  {
    heading: 'Make Money with Us',
    links: [
      'Sell on Amazon',
      'Sell under Amazon Accelerator',
      'Protect and Build Your Brand',
      'Amazon Global Selling',
      'Supply to Amazon',
      'Become an Affiliate',
      'Fulfilment by Amazon',
      'Advertise Your Products',
      'Amazon Pay on Merchants',
    ],
  },
  {
    heading: 'Let Us Help You',
    links: [
      'Your Account',
      'Returns Centre',
      'Recalls and Product Safety Alerts',
      '100% Purchase Protection',
      'Amazon App Download',
      'Help',
    ],
  },
];

const SUB_BRANDS = [
  { name: 'AbeBooks', sub: 'Books, art & collectibles' },
  { name: 'Amazon Web Services', sub: 'Scalable Cloud Computing Services' },
  { name: 'Audible', sub: 'Download Audio Books' },
  { name: 'IMDb', sub: 'Movies, TV & Celebrities' },
  { name: 'Shopbop', sub: 'Designer Fashion Brands' },
  { name: 'Amazon Business', sub: 'Everything For Your Business' },
  { name: 'Amazon Music', sub: 'Stream millions of songs' },
];

export default function Footer() {
  return (
    <footer>
      {/* Back to top */}
      <div
        className="bg-[#37475a] py-3 text-center text-sm text-white cursor-pointer hover:bg-[#4a5f74] transition-colors"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to top
      </div>

      {/* Main Footer */}
      <div className="bg-[#232f3e] py-10">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <h4 className="mb-3 text-sm font-bold text-white">
                  {col.heading}
                </h4>

                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#ddd] hover:text-white hover:underline"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#37475a]" />

      {/* Logo Section */}
      <div className="bg-[#232f3e] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-8 sm:flex-row sm:justify-center">
          <div className="text-2xl font-bold text-white">
            amazon<span className="text-[#f90]">.in</span>
          </div>

          <div className="flex gap-3">
            <select className="rounded border border-stone-500 bg-[#232f3e] px-3 py-1.5 text-sm text-white">
              <option>🌐 English</option>
              <option>हिन्दी</option>
              <option>தமிழ்</option>
            </select>

            <select className="rounded border border-stone-500 bg-[#232f3e] px-3 py-1.5 text-sm text-white">
              <option>🇮🇳 India</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bottom Brands */}
      <div className="bg-[#131a22] py-8">
        <div className="mx-auto max-w-7xl px-8">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {SUB_BRANDS.map((brand) => (
              <a
                key={brand.name}
                href="#"
                className="text-center hover:underline"
              >
                <p className="text-sm font-semibold text-[#ddd]">
                  {brand.name}
                </p>
                <p className="text-xs text-stone-500">
                  {brand.sub}
                </p>
              </a>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-xs text-stone-500">
            <a href="#" className="hover:text-stone-300 hover:underline">
              Conditions of Use & Sale
            </a>

            <a href="#" className="hover:text-stone-300 hover:underline">
              Privacy Notice
            </a>

            <a href="#" className="hover:text-stone-300 hover:underline">
              Interest-Based Ads
            </a>
          </div>

          <p className="mt-2 text-center text-xs text-stone-600">
            © 1996-2026, Amazon.com, Inc. or its affiliates
          </p>
        </div>
      </div>
    </footer>
  );
}