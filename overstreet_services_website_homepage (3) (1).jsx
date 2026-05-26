export default function OverstreetServicesWebsite() {
  const stats = [
    { number: '500+', label: 'Jobs Completed' },
    { number: '24hr', label: 'Fast Response Time' },
    { number: '5-Star', label: 'Customer Service' },
    { number: '100%', label: 'Free Estimates' },
  ];
  const services = [
    {
      title: 'Junk Removal',
      icon: '🛻',
      desc: 'Furniture, trash, debris, hot tubs, sheds, and unwanted junk hauled away quickly.',
    },
    {
      title: 'Estate Cleanouts',
      icon: '🏠',
      desc: 'Full property cleanouts with dependable service and professional care.',
    },
    {
      title: 'Garage Cleanouts',
      icon: '🧰',
      desc: 'Take your garage back from years of clutter and storage overload.',
    },
    {
      title: 'Appliance Removal',
      icon: '🧺',
      desc: 'Washers, dryers, refrigerators, and bulky items removed safely.',
    },
  ];

  const reviews = [
    'Fast, professional, and affordable. They cleaned my garage in one afternoon.',
    'Overstreet Services hauled away years of junk and made the process easy.',
    'Great communication, fair pricing, and hardworking crew. Highly recommend!',
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1974&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/75"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="flex justify-center mb-8">
            <div className="rounded-full border-4 border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.6)] overflow-hidden bg-zinc-900 p-3">
              <img
                src="https://placehold.co/500x500/png?text=UPLOAD+YOUR+LOGO"
                alt="Overstreet Services Logo"
                className="w-56 h-56 object-cover rounded-full"
              />
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tight">
            Overstreet
            <span className="block text-red-500">Services</span>
          </h1>

          <p className="mt-8 text-xl md:text-3xl text-zinc-300 max-w-4xl mx-auto leading-relaxed">
            Junk Removal • Estate Cleanouts • Garage Cleanouts • Appliance Removal
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 max-w-5xl mx-auto">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-zinc-900/80 backdrop-blur border border-zinc-700 rounded-3xl p-6 shadow-2xl"
              >
                <div className="text-4xl font-black text-red-500">
                  {stat.number}
                </div>
                <div className="text-zinc-300 mt-2 text-lg font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row gap-6 justify-center items-center">
            <a
              href="tel:8176946400"
              className="bg-red-600 hover:bg-red-700 transition-all hover:scale-105 px-10 py-5 rounded-2xl text-2xl font-black shadow-2xl"
            >
              Call 817-694-6400
            </a>

            <button className="border-2 border-white hover:bg-white hover:text-black transition-all hover:scale-105 px-10 py-5 rounded-2xl text-2xl font-black">
              Free Estimates
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Our Services
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              Reliable junk hauling and cleanup solutions for homes, garages, estates, and properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-zinc-900 border border-zinc-800 rounded-[30px] p-8 shadow-2xl hover:border-red-500 transition-all hover:-translate-y-2"
              >
                <div className="text-6xl mb-5">{service.icon}</div>
                <h3 className="text-3xl font-black mb-4">{service.title}</h3>
                <p className="text-zinc-400 leading-relaxed text-lg">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 bg-gradient-to-b from-black to-zinc-950">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-black uppercase leading-tight">
              One Man. One Mule.
              <span className="block text-red-500">
                No Junk Left Behind.
              </span>
            </h2>

            <p className="mt-8 text-zinc-300 text-xl leading-relaxed">
              Overstreet Services delivers dependable junk hauling with personality and hardworking Texas values.
            </p>

            <p className="mt-6 text-zinc-400 text-lg leading-relaxed">
              From packed garages and estate cleanouts to bulky appliance removal, we show up ready to work and leave your property cleaner than we found it.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <div className="bg-red-600 px-6 py-4 rounded-2xl font-black text-lg shadow-xl">
                Same-Day Service
              </div>
              <div className="bg-zinc-800 px-6 py-4 rounded-2xl font-black text-lg shadow-xl">
                Free Estimates
              </div>
              <div className="bg-zinc-800 px-6 py-4 rounded-2xl font-black text-lg shadow-xl">
                Locally Owned
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://placehold.co/900x900/png?text=UPLOAD+MASCOT+IMAGE"
              alt="Overstreet Mascot"
              className="rounded-[40px] border-4 border-red-600 shadow-2xl"
            />

            <div className="absolute -bottom-8 left-6 bg-red-600 border-4 border-black px-8 py-5 rounded-3xl shadow-2xl">
              <p className="text-3xl font-black">817-694-6400</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <section className="py-24 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Fleet & Branding
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              Professional branded trucks and trailers built to stand out and get the job done.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            <div className="overflow-hidden rounded-[40px] border border-zinc-800 shadow-2xl bg-zinc-900">
              <img
                src="https://placehold.co/1400x800/png?text=UPLOAD+FACEBOOK+BANNER"
                alt="Facebook Banner"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>

            <div className="overflow-hidden rounded-[40px] border border-zinc-800 shadow-2xl bg-zinc-900">
              <img
                src="https://placehold.co/1400x800/png?text=UPLOAD+CIRCLE+LOGO"
                alt="Circle Logo"
                className="w-full h-full object-cover hover:scale-105 transition duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Before & After */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Before & After Results
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              See the transformation from packed garages to clean, organized spaces.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[40px] border border-zinc-800 bg-black shadow-2xl"
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={`https://placehold.co/900x700/png?text=DIRTY+GARAGE+${item}`}
                      alt={`Dirty Garage ${item}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-red-600 px-4 py-2 rounded-xl font-black uppercase">
                      Before
                    </div>
                  </div>

                  <div className="relative">
                    <img
                      src={`https://placehold.co/900x700/png?text=CLEAN+GARAGE+${item}`}
                      alt={`Clean Garage ${item}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-green-600 px-4 py-2 rounded-xl font-black uppercase">
                      After
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Why Customers Choose Us
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              Built to outperform ordinary junk removal companies with better service, better communication, and better branding.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Fast Response',
                desc: 'Quick callbacks, same-day estimates, and rapid junk removal scheduling.',
              },
              {
                title: 'Professional Branding',
                desc: 'Clean branded trucks, uniforms, and a memorable company image customers trust.',
              },
              {
                title: 'Heavy-Duty Cleanouts',
                desc: 'From packed garages to estate cleanouts, we handle difficult jobs efficiently.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-zinc-900 rounded-[30px] p-10 border border-zinc-800 shadow-2xl hover:border-red-500 transition-all"
              >
                <h3 className="text-3xl font-black mb-4 text-red-500">
                  {item.title}
                </h3>
                <p className="text-zinc-300 text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Service Areas
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              Proudly serving local communities with dependable junk hauling and cleanout services.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {['Austin', 'Round Rock', 'Cedar Park', 'Georgetown', 'Pflugerville', 'Leander', 'Buda', 'Kyle', 'Lakeway', 'Bastrop'].map((city) => (
              <div
                key={city}
                className="bg-black border border-zinc-800 rounded-2xl py-5 px-4 text-center text-xl font-black shadow-xl hover:border-red-500 transition"
              >
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Simple Pricing
            </h2>
            <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
              Fair upfront pricing with no hidden fees.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Small Loads',
                price: '$99+',
                desc: 'Single items, appliances, or small cleanups.',
              },
              {
                title: 'Medium Loads',
                price: '$249+',
                desc: 'Garage cleanouts and moderate junk removal jobs.',
              },
              {
                title: 'Full Cleanouts',
                price: '$499+',
                desc: 'Large estate cleanouts and full property removals.',
              },
            ].map((plan) => (
              <div
                key={plan.title}
                className="bg-zinc-900 border border-zinc-800 rounded-[35px] p-10 shadow-2xl hover:border-red-500 transition-all"
              >
                <h3 className="text-3xl font-black uppercase">
                  {plan.title}
                </h3>
                <div className="text-6xl font-black text-red-500 mt-6">
                  {plan.price}
                </div>
                <p className="mt-6 text-zinc-300 text-lg leading-relaxed">
                  {plan.desc}
                </p>
                <button className="mt-8 w-full bg-red-600 hover:bg-red-700 transition py-4 rounded-2xl text-xl font-black shadow-xl">
                  Get Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-gradient-to-b from-zinc-950 to-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Customer Reviews
            </h2>
            <p className="text-zinc-400 mt-4 text-xl">
              Trusted cleanout service with five-star results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-[30px] p-8 border border-zinc-800 shadow-2xl"
              >
                <div className="text-yellow-400 text-3xl mb-4">★★★★★</div>
                <p className="text-zinc-300 text-lg leading-relaxed">
                  {review}
                </p>
                <div className="mt-6 text-red-500 uppercase font-black tracking-wide">
                  Verified Customer
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black uppercase">
              Recent Jobs
            </h2>
            <p className="text-zinc-400 mt-4 text-xl">
              Real projects. Real transformations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-[30px] border border-zinc-800 shadow-2xl"
              >
                <img
                  src={`https://placehold.co/1000x700/png?text=PROJECT+${item}`}
                  alt={`Project ${item}`}
                  className="w-full h-80 object-cover hover:scale-110 transition duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-red-600 text-center px-6">
        <h2 className="text-5xl md:text-7xl font-black uppercase leading-tight text-white">
          Ready To Clear
          <span className="block text-black">That Junk?</span>
        </h2>

        <p className="mt-6 text-2xl text-white/90 max-w-3xl mx-auto">
          Call Overstreet Services today for fast and affordable junk removal.
        </p>

        <a
          href="tel:8176946400"
          className="inline-block mt-10 bg-black hover:bg-zinc-900 transition-all hover:scale-105 px-12 py-6 rounded-3xl text-3xl font-black shadow-2xl"
        >
          817-694-6400
        </a>
      </section>

      {/* Social Media */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-black uppercase">
            Follow Us Online
          </h2>

          <p className="text-zinc-400 mt-4 text-xl max-w-3xl mx-auto">
            Add your social media links below to connect with customers and showcase your work.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <a
              href="#"
              className="bg-blue-600 px-8 py-5 rounded-2xl text-xl font-black shadow-2xl hover:scale-105 transition"
            >
              Facebook
            </a>

            <a
              href="#"
              className="bg-pink-600 px-8 py-5 rounded-2xl text-xl font-black shadow-2xl hover:scale-105 transition"
            >
              Instagram
            </a>

            <a
              href="#"
              className="bg-zinc-800 border border-zinc-700 px-8 py-5 rounded-2xl text-xl font-black shadow-2xl hover:scale-105 transition"
            >
              TikTok
            </a>

            <a
              href="#"
              className="bg-red-700 px-8 py-5 rounded-2xl text-xl font-black shadow-2xl hover:scale-105 transition"
            >
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-10 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-3xl font-black uppercase">
              Overstreet <span className="text-red-500">Services</span>
            </h3>

            <p className="text-zinc-500 mt-2">
              Junk Removal • Estate Cleanouts • Garage Cleanouts • Appliance Removal
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-2xl font-black">817-694-6400</p>
            <p className="text-zinc-500 mt-2">
              Serving local communities with pride.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
