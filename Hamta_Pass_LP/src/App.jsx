import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'

function App() {
  const [activeFaq, setActiveFaq] = useState(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [showExitIntent, setShowExitIntent] = useState(false)
  const [showWhatsappPopup, setShowWhatsappPopup] = useState(false)
  const [showFloatingCta, setShowFloatingCta] = useState(false)
  const [lightboxImage, setLightboxImage] = useState(null)

  const nextBatch = useMemo(() => new Date('2026-07-20T06:00:00'), [])
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(nextBatch))
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 700], [0, 150])

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(nextBatch)), 1000)
    return () => clearInterval(timer)
  }, [nextBatch])

  useEffect(() => {
    const handleMouseLeave = (event) => {
      if (event.clientY <= 10) setShowExitIntent(true)
    }
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [])

  useEffect(() => {
    const onScroll = () => setShowFloatingCta(window.scrollY > 650)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-slate-950 text-slate-100">
      <header className="relative min-h-screen overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-slate-950/75 to-slate-950" />
        </motion.div>

        <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24">
          <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2 text-xs uppercase tracking-[0.3em] backdrop-blur-md">
            Hampta Pass | Himachal Pradesh
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Hampta Pass Trek - Walk Between Two Worlds
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200 md:text-xl">
            Experience the dramatic crossover from lush green Kullu valleys to the barren landscapes of Spiti.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {['14,100 ft', '5 Days', 'Moderate Difficulty', 'Best Seller Trek'].map((item) => (
              <span key={item} className="rounded-full border border-white/25 bg-slate-800/60 px-4 py-2 text-sm backdrop-blur-sm">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#book" className="rounded-full bg-emerald-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500">
              Book Your Trek
            </a>
            <a href="/hampta-pass-itinerary.pdf" download className="rounded-full border border-white/60 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20">
              Download Itinerary
            </a>
          </div>

          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {trustIndicators.map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
                <p className="text-lg font-semibold text-white">{item.value}</p>
                <p className="text-sm text-slate-200">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl border border-amber-300/40 bg-amber-400/10 px-4 py-2 text-sm text-amber-100">
            <span className="h-2 w-2 rounded-full bg-amber-300" />
            Next Batch Discount Ends In {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
          </div>
        </div>
      </header>

      <section className="sticky top-0 z-30 border-y border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-6 py-4 md:grid-cols-4 lg:grid-cols-8">
          {quickInfo.map((item) => (
            <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-[11px] uppercase tracking-wide text-slate-400">{item.label}</p>
              <p className="text-sm font-semibold text-slate-100">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <main className="space-y-28 pb-24">
        <section className="mx-auto grid max-w-7xl gap-12 px-6 pt-20 lg:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-300">Why Hampta Pass</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">A dramatic crossover trek with river crossings, snow patches, meadows, and glaciers.</h2>
            <p className="mt-6 text-slate-300">
              Hampta Pass packs the full Himalayan adventure into one legendary route. You cross lush Kullu forests, glacial valleys, and descend into the stark beauty of Spiti.
            </p>
            <ul className="mt-8 space-y-3 text-slate-200">
              {whyHampta.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {storyImages.map((item) => (
              <motion.article key={item.title} whileHover={{ y: -8 }} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                <img src={item.image} alt={item.title} className="h-52 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-sm text-slate-300">{item.copy}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Visual Gallery</h2>
          <p className="mt-3 max-w-2xl text-slate-300">Masonry visuals featuring drone shots, campsites, river crossings, snow trails, and Chandratal moments.</p>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {gallery.map((item) => (
              <motion.button key={item.alt} type="button" whileHover={{ scale: 1.02 }} onClick={() => setLightboxImage(item)} className="mb-4 block w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left">
                <img src={item.src} alt={item.alt} className="w-full object-cover transition duration-300 hover:brightness-110" loading="lazy" />
              </motion.button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Trek Highlights</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => (
              <motion.article key={item.title} whileHover={{ scale: 1.02 }} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <p className="text-2xl">{item.icon}</p>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{item.copy}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="itinerary" className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Detailed Itinerary</h2>
          <div className="mt-10 space-y-5">
            {itinerary.map((day, idx) => (
              <article key={day.day} className="grid gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md lg:grid-cols-[140px_1fr_290px]">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-sky-200">Day {idx + 1}</p>
                  <p className="text-xl font-semibold">{day.day}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">{day.title}</p>
                  <p className="mt-2 text-slate-300">{day.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-white/10 px-3 py-1">Elevation: {day.elevation}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">Distance: {day.distance}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">Trek Time: {day.time}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1">Difficulty: {day.difficulty}</span>
                  </div>
                </div>
                <img src={day.image} alt={day.day} className="h-48 w-full rounded-2xl object-cover lg:h-full" loading="lazy" />
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Costing</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {pricing.map((plan) => (
              <article key={plan.name} className={`rounded-3xl border p-6 ${plan.popular ? 'border-emerald-400 bg-emerald-500/10' : 'border-white/10 bg-white/5'}`}>
                {plan.popular && <p className="mb-3 inline-flex rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold">Most Popular</p>}
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <p className="mt-2 text-3xl font-semibold">{plan.price}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-200">
                  {plan.features.map((feature) => (
                    <li key={feature}>- {feature}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-amber-200">{plan.note}</p>
                <button type="button" className="mt-6 w-full rounded-full bg-white/90 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white">
                  Select {plan.name}
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Why Choose Us</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {chooseUs.map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">{item}</div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <motion.div key={stat.label} whileInView={{ opacity: [0, 1], y: [20, 0] }} viewport={{ once: true }} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                  <p className="text-3xl font-semibold text-emerald-300">{stat.value}</p>
                  <p className="text-sm text-slate-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold md:text-5xl">Testimonials</h2>
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="grid gap-6 lg:grid-cols-[150px_1fr]">
              <img src={testimonials[activeTestimonial].image} alt={testimonials[activeTestimonial].name} className="h-32 w-32 rounded-full object-cover" />
              <div>
                <p className="text-amber-300">★★★★★</p>
                <p className="mt-3 text-lg text-slate-100">{testimonials[activeTestimonial].quote}</p>
                <p className="mt-4 font-semibold">{testimonials[activeTestimonial].name}</p>
                <p className="text-sm text-slate-400">{testimonials[activeTestimonial].title}</p>
                <p className="mt-2 text-sm text-sky-200">{testimonials[activeTestimonial].video}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-semibold md:text-5xl">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-3">
            {faq.map((item, idx) => (
              <div key={item.q} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)}>
                  <span className="font-medium">{item.q}</span>
                  <span>{activeFaq === idx ? '-' : '+'}</span>
                </button>
                {activeFaq === idx && <p className="mt-3 text-sm text-slate-300">{item.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="book" className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[url('https://images.unsplash.com/photo-1464822759844-d150ad6d1d2f?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center p-8 md:p-12">
            <div className="absolute inset-0 bg-slate-950/75" />
            <div className="relative grid gap-7 lg:grid-cols-2">
              <div>
                <h2 className="text-3xl font-semibold md:text-5xl">Your Himalayan Adventure Starts Here</h2>
                <p className="mt-4 text-slate-200">Limited seats available. Upcoming batch dates are filling fast.</p>
                <p className="mt-5 inline-flex rounded-full bg-amber-400/15 px-3 py-1 text-sm text-amber-100">Upcoming Batch: 20 July 2026 | Early bird discount live</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#book" className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold">Reserve Your Spot</a>
                  <button type="button" onClick={() => setShowWhatsappPopup(true)} className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold">Talk to an Expert</button>
                </div>
              </div>
              <form className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
                <p className="mb-4 text-lg font-semibold">Lead Capture Form</p>
                <input className="mb-3 w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Full name" />
                <input className="mb-3 w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Phone / WhatsApp" />
                <input className="mb-3 w-full rounded-xl border border-white/20 bg-slate-900/60 px-4 py-3 text-sm outline-none focus:border-emerald-400" placeholder="Email" />
                <button type="button" className="w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold">Reserve Your Spot</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-slate-950/95">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-4">
          <div>
            <p className="text-lg font-semibold">Travzee</p>
            <p className="mt-3 text-sm text-slate-300">Premium Himalayan expedition experiences.</p>
          </div>
          <div>
            <p className="font-semibold">Contact Info</p>
            <p className="mt-2 text-sm text-slate-300">+91 98765 43210</p>
            <p className="text-sm text-slate-300">hello@travzee.in</p>
          </div>
          <div>
            <p className="font-semibold">Trek Categories</p>
            <p className="mt-2 text-sm text-slate-300">Beginner Himalayan Treks</p>
            <p className="text-sm text-slate-300">High Altitude Treks</p>
            <p className="text-sm text-slate-300">Weekend Escapes</p>
          </div>
          <div>
            <p className="font-semibold">Newsletter + Instagram</p>
            <input className="mt-3 w-full rounded-xl border border-white/20 bg-slate-900/60 px-3 py-2 text-sm" placeholder="Enter your email" />
            <p className="mt-2 text-xs text-sky-300">Instagram gallery preview: @travzee.adventures</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showFloatingCta && (
          <motion.a initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} href="#book" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-emerald-600 px-7 py-3 text-sm font-semibold shadow-2xl shadow-emerald-700/40">
            Book Hampta Pass Trek
          </motion.a>
        )}
      </AnimatePresence>

      <button type="button" onClick={() => setShowWhatsappPopup((prev) => !prev)} className="fixed bottom-24 right-6 z-50 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold shadow-xl">
        WhatsApp
      </button>
      {showWhatsappPopup && (
        <div className="fixed bottom-40 right-6 z-50 w-72 rounded-2xl border border-white/20 bg-slate-900/95 p-4 backdrop-blur">
          <p className="font-semibold">WhatsApp Inquiry</p>
          <p className="mt-1 text-sm text-slate-300">Share your dates and group size. We will reply quickly.</p>
          <input className="mt-3 w-full rounded-lg border border-white/15 bg-slate-800 px-3 py-2 text-sm" placeholder="Your message" />
          <button type="button" className="mt-3 w-full rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold">Start Chat</button>
        </div>
      )}

      <AnimatePresence>
        {showExitIntent && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-6">
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-md rounded-3xl border border-white/15 bg-slate-900 p-6">
              <p className="text-2xl font-semibold">Wait! Claim Early Bird Discount</p>
              <p className="mt-3 text-slate-300">Leave your WhatsApp number and secure your Hampta Pass spot at a special price.</p>
              <input className="mt-4 w-full rounded-xl border border-white/20 bg-slate-800 px-4 py-3 text-sm" placeholder="Phone number" />
              <button type="button" onClick={() => setShowExitIntent(false)} className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold">Claim Offer</button>
              <button type="button" onClick={() => setShowExitIntent(false)} className="mt-2 w-full rounded-xl border border-white/20 px-4 py-3 text-sm">No Thanks</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-6">
            <button type="button" onClick={() => setLightboxImage(null)} className="absolute right-6 top-6 rounded-full border border-white/40 px-3 py-1 text-white">
              Close
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt} className="max-h-[82vh] w-full max-w-5xl rounded-2xl object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function getTimeLeft(nextBatch) {
  const diff = nextBatch.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

const trustIndicators = [
  { value: '10,000+', label: 'Trekkers' },
  { value: 'Certified', label: 'Trek Leaders' },
  { value: 'Safety', label: 'First' },
  { value: '4.9/5', label: 'Ratings' },
]

const quickInfo = [
  { label: 'Trek Duration', value: '5 Days' },
  { label: 'Trek Distance', value: '26 km' },
  { label: 'Altitude', value: '14,100 ft' },
  { label: 'Starting Point', value: 'Manali' },
  { label: 'Difficulty', value: 'Moderate' },
  { label: 'Best Time', value: 'Jun-Sep' },
  { label: 'Batch Dates', value: '20 Jul, 27 Jul' },
  { label: 'Price', value: 'From Rs 9,999' },
]

const whyHampta = [
  'Two completely different landscapes in one trek: Kullu greenery to Spiti desert.',
  'Thrilling river crossings and snow patches that test and excite you.',
  'High altitude meadows, glacier valleys, and wide open mountain skies.',
  'Chandratal Lake finale that feels cinematic and surreal.',
]

const storyImages = [
  { title: 'Green Kullu Valley', copy: 'Begin through pine forests, meadows, and flowing streams.', image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=900&q=80' },
  { title: 'River Crossings', copy: 'Glacial water crossings with trained trek leaders.', image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=900&q=80' },
  { title: 'Snow Trails', copy: 'Snow patches and dramatic pass sections near Hampta top.', image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80' },
  { title: 'Chandratal Magic', copy: 'End with one of the most beautiful Himalayan lakes.', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80' },
]

const gallery = [
  { src: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=80', alt: 'Drone mountain shot' },
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80', alt: 'Campsite visuals' },
  { src: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=80', alt: 'Snow trail crossing' },
  { src: 'https://images.unsplash.com/photo-1444201983204-c43cbd584d93?auto=format&fit=crop&w=900&q=80', alt: 'River crossing' },
  { src: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80', alt: 'Bonfire moments' },
  { src: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80', alt: 'Group trekking experience' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80', alt: 'Chandratal lake' },
]

const highlights = [
  { icon: '⛰️', title: 'Scenic Crossover Trek', copy: 'Transition from green valleys to barren mountain deserts.' },
  { icon: '❄️', title: 'Glacier Valleys', copy: 'Trek through icy valleys and dramatic mountain walls.' },
  { icon: '🏕️', title: 'High Altitude Camping', copy: 'Camp under stars at breathtaking Himalayan campsites.' },
  { icon: '🥾', title: 'Snow Trekking', copy: 'Enjoy safe snow sections led by experienced mountain teams.' },
  { icon: '🌙', title: 'Chandratal Lake Bonus', copy: 'Add the moon-lake experience to complete your journey.' },
  { icon: '📸', title: 'Mountain Photography', copy: 'Every turn brings postcard-perfect mountain frames.' },
  { icon: '🧭', title: 'Beginner Friendly Moderate Trek', copy: 'Perfect for first-time high-altitude trekkers with guidance.' },
]

const itinerary = [
  { day: 'Day 1', title: 'Manali to Jobra', elevation: '9,800 ft', distance: '2 km', time: '2-3 hrs', difficulty: 'Easy', description: 'Drive to Jobra and start with an acclimatization walk to Chika camp.', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80' },
  { day: 'Day 2', title: 'Chika to Balu Ka Ghera', elevation: '11,900 ft', distance: '8.5 km', time: '6-7 hrs', difficulty: 'Moderate', description: 'Follow river bends and boulder fields while climbing toward the pass valley.', image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1000&q=80' },
  { day: 'Day 3', title: 'Hampta Pass crossing', elevation: '14,100 ft', distance: '7 km', time: '8-9 hrs', difficulty: 'Moderate to Hard', description: 'Cross Hampta top with snow patches, then descend to Shea Goru.', image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1000&q=80' },
  { day: 'Day 4', title: 'Shea Goru to Chhatru', elevation: '11,000 ft', distance: '6 km', time: '5-6 hrs', difficulty: 'Moderate', description: 'Walk through dramatic Spiti side terrain and reach Chhatru roadhead.', image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=1000&q=80' },
  { day: 'Day 5', title: 'Chandratal and return', elevation: '14,100 ft drive point', distance: 'Road journey', time: '7-8 hrs', difficulty: 'Easy', description: 'Visit Chandratal Lake and begin your return with unforgettable memories.', image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1000&q=80' },
]

const pricing = [
  { name: 'Basic Package', price: 'Rs 9,999', popular: false, note: 'Limited seats available', features: ['Meals', 'Tents', 'Trek leader', 'Transport', 'Permits', 'Camping equipment'] },
  { name: 'Deluxe Package', price: 'Rs 13,499', popular: true, note: 'Early bird discount active', features: ['All Basic inclusions', 'Premium camps', 'Improved gear', 'Medical support', 'Priority logistics', 'Comfort add-ons'] },
  { name: 'Premium Package', price: 'Rs 17,999', popular: false, note: 'Upcoming batch filling fast', features: ['All Deluxe inclusions', 'Small group size', 'Priority assistance', 'Pro support team', 'Premium comfort', 'Best experience'] },
]

const chooseUs = ['Certified guides', 'Oxygen cylinders', 'Medical support', 'Eco-friendly trekking', 'Local guides', 'Safe camping', '24/7 assistance']

const stats = [
  { value: '15K+', label: 'Happy Trekkers' },
  { value: '500+', label: 'Successful Batches' },
  { value: '4.9/5', label: 'Reviews' },
]

const testimonials = [
  { name: 'Aarav Mehta', title: 'Solo Trekker', quote: 'From planning to summit day, everything felt safe, premium, and unforgettable.', video: 'Video review: @aarav_ontrails', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80' },
  { name: 'Naina Sharma', title: 'College Group Lead', quote: 'Our team had the best Himalayan adventure. Chandratal was absolutely magical.', video: 'Video review: @naina.treks', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
  { name: 'Rohit Iyer', title: 'Young Professional', quote: 'A high-converting promise delivered in reality. Worth every rupee and every step.', video: 'Video review: @rohit.explores', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' },
]

const faq = [
  { q: 'Best time for Hampta Pass?', a: 'Mid June to late September is ideal for safe crossings and scenic conditions.' },
  { q: 'Is Hampta Pass difficult?', a: 'It is a moderate trek suitable for fit beginners with proper preparation.' },
  { q: 'What should I pack?', a: 'Warm layers, rain gear, trekking shoes, small daypack, and personal medication.' },
  { q: 'Is network available?', a: 'Network is limited and patchy after Manali, especially near campsites.' },
  { q: 'Fitness requirements?', a: 'You should comfortably jog 4 km and handle stairs with minimal breaks.' },
  { q: 'Safety concerns?', a: 'Every batch carries first aid, oxygen cylinders, and certified leaders.' },
  { q: 'Weather conditions?', a: 'Expect sunny days, cold nights, possible rain, and occasional snow patches.' },
]

export default App
