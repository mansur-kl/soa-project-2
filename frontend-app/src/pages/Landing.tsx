
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Clock3,
  CarFront,
  Menu,
  Zap,
  Star
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#07111b] text-white overflow-hidden">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-teal-400 rounded-xl flex items-center justify-center text-[#07111b]">
            <CarFront size={28} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">
            Urban<span className="text-teal-400">Glide</span>
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-300">
          <a href="#features" className="hover:text-teal-400 transition">Features</a>
          <a href="#about" className="hover:text-teal-400 transition">About</a>
          <a href="#safety" className="hover:text-teal-400 transition">Safety</a>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="bg-white text-[#07111b] px-5 py-2.5 rounded-xl font-semibold hover:bg-teal-400 transition"
        >
          Sign In
        </button>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-12 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Hero Text */}
          <div>
            <div className="inline-flex items-center gap-2 border border-teal-400/30 bg-teal-400/10 text-teal-300 px-4 py-2 rounded-full text-sm mb-8">
              <Zap size={16} />
              Smart rides. Smarter cities.
            </div>

            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Move freely.
              <br />
              <span className="text-teal-400">Live fully.</span>
            </h2>

            <p className="text-gray-400 text-lg md:text-xl mt-6 max-w-xl leading-relaxed">
              Your journey deserves more than just a ride.
              Experience effortless booking, reliable drivers
              and smarter journeys with UrbanGlide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                onClick={() => navigate('/login?role=passenger')}
                className="flex items-center justify-center gap-3 bg-teal-400 text-[#07111b] px-7 py-4 rounded-xl font-bold text-lg hover:bg-teal-300 transition shadow-lg shadow-teal-400/20"
              >
                Book a Ride
                <ArrowRight size={20} />
              </button>

              <button
                onClick={() => navigate('/login?role=driver')}
                className="flex items-center justify-center gap-3 border border-white/15 px-7 py-4 rounded-xl font-semibold hover:bg-white/5 transition"
              >
                Become a Driver
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-10 mt-14">
              <div>
                <h3 className="text-3xl font-bold">24/7</h3>
                <p className="text-gray-400 mt-1">Ride availability</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">Secure</h3>
                <p className="text-gray-400 mt-1">Ride experience</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold">Smart</h3>
                <p className="text-gray-400 mt-1">Ride matching</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-teal-400/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

            <div className="relative bg-[#111e2b] border border-white/10 rounded-3xl p-5 md:p-8 shadow-2xl">

              {/* Map visual */}
              <div className="h-[340px] md:h-[420px] rounded-2xl overflow-hidden relative bg-[#162737]">

                <div className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(45deg, transparent 45%, #4b657a 46%, #4b657a 48%, transparent 49%), linear-gradient(-45deg, transparent 45%, #4b657a 46%, #4b657a 48%, transparent 49%)',
                    backgroundSize: '80px 80px'
                  }}
                />

                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 400 350" className="w-full h-full">
                    <path
                      d="M30 280 C100 250, 90 100, 190 130 S280 260, 360 70"
                      fill="none"
                      stroke="#263e51"
                      strokeWidth="22"
                    />

                    <path
                      d="M30 280 C100 250, 90 100, 190 130 S280 260, 360 70"
                      fill="none"
                      stroke="#5eead4"
                      strokeWidth="4"
                      strokeDasharray="8 8"
                    />

                    <circle cx="30" cy="280" r="12" fill="#5eead4" />
                    <circle cx="30" cy="280" r="22" fill="#5eead4" opacity=".15" />

                    <circle cx="360" cy="70" r="12" fill="#ffffff" />
                    <circle cx="360" cy="70" r="22" fill="#ffffff" opacity=".15" />
                  </svg>
                </div>

                {/* Pickup */}
                <div className="absolute bottom-8 left-5 md:left-8 bg-[#07111b]/90 border border-teal-400/30 rounded-xl p-3 shadow-xl">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-teal-400" />
                    <div>
                      <p className="text-xs text-gray-400">Pickup</p>
                      <p className="text-sm font-semibold">Your location</p>
                    </div>
                  </div>
                </div>

                {/* Destination */}
                <div className="absolute top-8 right-5 md:right-8 bg-[#07111b]/90 border border-white/10 rounded-xl p-3 shadow-xl">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-white" />
                    <div>
                      <p className="text-xs text-gray-400">Destination</p>
                      <p className="text-sm font-semibold">Your destination</p>
                    </div>
                  </div>
                </div>

                {/* Driver */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-400 rounded-xl p-3 text-[#07111b] shadow-lg shadow-teal-400/30">
                  <CarFront size={28} />
                </div>
              </div>

              {/* Ride preview */}
              <div className="mt-5 bg-[#07111b] border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-teal-400">
                    <Clock3 size={16} />
                    <span className="text-sm">Quick booking</span>
                  </div>
                  <h3 className="font-bold text-lg mt-2">Your next ride awaits</h3>
                  <p className="text-gray-400 text-sm mt-1">Book whenever you need to go.</p>
                </div>

                <button
                  onClick={() => navigate('/login?role=passenger')}
                  className="w-12 h-12 rounded-xl bg-teal-400 text-[#07111b] flex items-center justify-center hover:bg-teal-300 transition"
                >
                  <ArrowRight size={22} />
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Features */}
        <section id="features" className="mt-28">
          <div className="text-center mb-14">
            <p className="text-teal-400 font-semibold tracking-wider uppercase text-sm">
              Why UrbanGlide
            </p>
            <h2 className="text-3xl md:text-5xl font-bold mt-4">
              Your journey, simplified.
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Designed to make everyday travel easier, safer and more convenient.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-[#111e2b] border border-white/5 rounded-2xl p-7 hover:border-teal-400/30 transition">
              <div className="w-14 h-14 bg-teal-400/10 rounded-xl flex items-center justify-center text-teal-400 mb-6">
                <MapPin size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Easy Booking</h3>
              <p className="text-gray-400 leading-relaxed">
                Select your pickup and destination and book your journey through a simple interface.
              </p>
            </div>

            <div id="safety" className="bg-[#111e2b] border border-white/5 rounded-2xl p-7 hover:border-teal-400/30 transition">
              <div className="w-14 h-14 bg-teal-400/10 rounded-xl flex items-center justify-center text-teal-400 mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Journeys</h3>
              <p className="text-gray-400 leading-relaxed">
                Authentication, ride tracking and secure system interactions support your ride experience.
              </p>
            </div>

            <div className="bg-[#111e2b] border border-white/5 rounded-2xl p-7 hover:border-teal-400/30 transition">
              <div className="w-14 h-14 bg-teal-400/10 rounded-xl flex items-center justify-center text-teal-400 mb-6">
                <CarFront size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Ride Choices</h3>
              <p className="text-gray-400 leading-relaxed">
                Choose from different vehicle options to suit your journey and budget.
              </p>
            </div>

          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-24 bg-[#111e2b] border border-white/5 rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-teal-400 uppercase font-semibold text-sm tracking-wider">
                About UrbanGlide
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mt-4 leading-tight">
                Built for the way cities move.
              </h2>
              <p className="text-gray-400 mt-5 leading-relaxed">
                UrbanGlide brings passengers, drivers and ride management
                together through a connected platform powered by
                modern technology.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#07111b] p-6 rounded-2xl">
                <Star className="text-teal-400 mb-4" />
                <h3 className="font-bold">Passenger First</h3>
                <p className="text-sm text-gray-400 mt-2">Simple and intuitive ride booking.</p>
              </div>

              <div className="bg-[#07111b] p-6 rounded-2xl">
                <ShieldCheck className="text-teal-400 mb-4" />
                <h3 className="font-bold">Trust & Safety</h3>
                <p className="text-sm text-gray-400 mt-2">Secure access and ride management.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 text-center bg-teal-400 rounded-3xl p-10 md:p-16 text-[#07111b]">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to move?
          </h2>
          <p className="mt-5 text-lg opacity-80">
            Your next journey starts with one click.
          </p>
          <button
            onClick={() => navigate('/login?role=passenger')}
            className="mt-8 bg-[#07111b] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#132638] transition inline-flex items-center gap-3"
          >
            Get Started
            <ArrowRight size={20} />
          </button>
        </section>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/10 py-10 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-teal-400 rounded-lg flex items-center justify-center text-[#07111b]">
              <CarFront size={22} />
            </div>
            <span className="font-bold text-xl">
              Urban<span className="text-teal-400">Glide</span>
            </span>
          </div>

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} UrbanGlide. All rights reserved.
          </p>

          <button
            onClick={() => navigate('/login')}
            className="text-gray-400 hover:text-teal-400 transition"
          >
            Sign In
          </button>
        </footer>
      </main>
    </div>
  );
}
