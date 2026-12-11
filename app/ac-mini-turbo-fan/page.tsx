"use client";

import React, { useState } from "react";

const PACKAGES = [
  {
    id: "pkg-1",
    title: "Buy 1 and get 1 FREE Atomizer",
    oldPrice: "₦35,500",
    newPrice: "₦26,000",
    amount: 26000,
    qty: 1,
    selectValue: "Buy 1pcs (AC Turbo Fan) + free mini Atomizer + free delivery= #26,000",
    features: [
      "1 Mini AC Turbo Fan",
      "1 FREE Atomizer",
      "FREE Delivery",
      "Payment On Delivery",
    ],
    badge: "",
  },
  {
    id: "pkg-2",
    title: "Buy 2 and get 2 FREE Atomizer",
    oldPrice: "₦71,000",
    newPrice: "₦48,000",
    amount: 48000,
    qty: 2,
    selectValue: "Buy 2pcs (AC Turbo Fan) + free mini Atomizer + free delivery= #48,000",
    features: [
      "2 Mini AC Turbo Fans",
      "2 FREE Atomizers",
      "FREE Delivery",
      "Payment On Delivery",
    ],
    badge: "MOST POPULAR",
  },
  {
    id: "pkg-3",
    title: "Buy 3 and get 3 FREE Atomizer",
    oldPrice: "₦105,500",
    newPrice: "₦70,000",
    amount: 70000,
    qty: 3,
    selectValue: "Buy 3pcs (AC Turbo Fan) + free mini Atomizer + free delivery= #70,000",
    features: [
      "3 Mini AC Turbo Fan",
      "3 FREE Atomizer",
      "FREE Delivery",
      "Payment On Delivery",
    ],
    badge: "BEST VALUE",
  },
];

const FAQS = [
  {
    q: '"I have bought handheld fans before and they disappointed me."',
    a: "We understand completely — most roadside or cheap plastic fans barely push air and break within weeks. The AC Mini Turbo Fan uses a high-speed brushless turbo motor with an instant cooling plate and 199-level adjustable airflow, built with durable ABS/aluminum materials.",
  },
  {
    q: '"What if it stops working quickly?"',
    a: "Every unit is backed by our 30-Day Money-Back & Quality Assurance Guarantee. If it does not meet your expectations in build quality, airflow power, or battery life, contact us and we will replace it or refund you.",
  },
  {
    q: '"I cannot pay online. I do not trust ordering things I have not seen."',
    a: "You do NOT need to pay online! We offer 100% Payment On Delivery nationwide. You inspect your package when our rider arrives before you pay.",
  },
  {
    q: '"Is delivery really free or is there a hidden charge?"',
    a: "Delivery is 100% FREE across Nigeria with zero hidden charges. You only pay the exact package price shown.",
  },
  {
    q: '"Is ₦35,000 the real price or a trick to get me to order?"',
    a: "The regular retail price is ₦35,500, and our current introductory batch is discounted to ₦26,000 while stock lasts. Once this batch sells out, the price returns to ₦35,500.",
  },
  {
    q: '"Whats the battery capacity and how long does it last?"',
    a: "It features a 4000mAh long-lasting rechargeable battery (USB-C fast charging) that delivers hours of continuous cooling on a single charge and can also be topped up from any power bank.",
  },
];

export default function AcMiniTurboFanPage() {
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0].selectValue);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    cityState: "",
  });

  const scrollToForm = (pkgValue?: string) => {
    if (pkgValue) {
      setSelectedPackage(pkgValue);
    }
    const el = document.getElementById("order-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const pkg = PACKAGES.find((p) => p.selectValue === selectedPackage) || PACKAGES[0];
    const phoneCombined = formData.whatsapp
      ? `${formData.phone} (WhatsApp: ${formData.whatsapp})`
      : formData.phone;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.fullName,
          customerEmail: formData.email || "",
          customerPhone: phoneCombined,
          amount: pkg.amount,
          items: [
            {
              name: `AC Mini Turbo Fan - ${pkg.title}`,
              quantity: pkg.qty,
              price: pkg.amount,
            },
          ],
          shippingAddress: `${formData.address}, ${formData.cityState}`,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to submit order. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to submit order.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Top Urgency Banner */}
      <div className="bg-red-700 text-white text-center py-3 px-4 font-bold text-sm md:text-base tracking-wide">
        LIMITED STOCK REMAINING — FREE DELIVERY + PAY ON DELIVERY — Order Before Stock Runs Out
      </div>

      {/* Hero Section 1 */}
      <section className="max-w-5xl mx-auto px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
              Finally Stay Completely Cool Anywhere In Nigeria Even if There Is No Light or AC
            </h1>
            <p className="text-gray-700 text-base md:text-lg mb-5 leading-relaxed">
              Introducing the Handheld Turbo Fan — the premium personal cooling device that delivers
              powerful, instant cool air wherever you go. Whether NEPA takes light or you are
              stranded in traffic, you will never suffer the heat again.
            </p>
            <p className="font-bold text-lg text-orange-600 mb-3">🔥 WHY IT’S GOING VIRAL?</p>
            <ul className="space-y-2 text-gray-800 font-medium mb-6">
              <li>💨 5-levels speed Turbo Cooling Power</li>
              <li>👜 Pocket-Sized &amp; Lightweight</li>
              <li>📟 Smart Digital Display</li>
              <li>🔋 3600mAh Long-Lasting Battery</li>
              <li>🔌 USB Rechargeable</li>
              <li>🌞 Perfect For Outdoor &amp; Indoor Heat</li>
            </ul>
            <button
              onClick={() => scrollToForm()}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg transition cursor-pointer"
            >
              ORDER NOW AND GET FREE GIFT
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-1-1.jpeg"
              alt="AC Mini Turbo Fan"
              className="rounded-xl shadow-md w-full h-64 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-2.jpg"
              alt="AC Mini Turbo Fan Cooling"
              className="rounded-xl shadow-md w-full h-64 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-3-1.jpeg"
              alt="AC Mini Turbo Fan Portable"
              className="rounded-xl shadow-md w-full h-56 object-cover col-span-2"
            />
          </div>
        </div>
      </section>

      {/* Hero Section 2 */}
      <section className="bg-slate-50 py-12 px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-3">
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-5.jpg"
              alt="AC Cooling Mini Turbo Fan"
              className="rounded-xl shadow-md w-full h-60 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-6.jpg"
              alt="AC Cooling Mini Turbo Fan Display"
              className="rounded-xl shadow-md w-full h-60 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/ac-turbo-fan-pic-7.jpg"
              alt="AC Cooling Mini Turbo Fan Handheld"
              className="rounded-xl shadow-md w-full h-56 object-cover col-span-2"
            />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4">
              Finally Say Goodbye to Burning Heat Stay Cool Anywhere In Nigeria Even if There Is No Light or AC
            </h2>
            <p className="text-gray-700 mb-5 leading-relaxed">
              Introducing the AC Cooling Mini Turbo Fan — the premium personal cooling device that
              delivers powerful, instant cool air wherever you go. Whether NEPA takes light or you
              are stranded in traffic, you will never suffer the heat again.
            </p>
            <p className="font-bold text-lg text-orange-600 mb-3">🔥 WHY IT’S GOING VIRAL?</p>
            <ul className="space-y-2 text-gray-800 font-medium mb-6">
              <li>💨 Instant AC Turbo Cooling Power</li>
              <li>💨 199-levels speed Turbo air Power</li>
              <li>👜 Pocket-Sized &amp; Lightweight</li>
              <li>📟 Smart Digital Display</li>
              <li>🔋 4000mAh Long-Lasting Battery</li>
              <li>🔌 USB Rechargeable</li>
              <li>🌞 Perfect For Outdoor &amp; Indoor Heat</li>
            </ul>
            <button
              onClick={() => scrollToForm()}
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg transition cursor-pointer"
            >
              ORDER NOW AND GET FREE GIFT
            </button>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-4">
          Are You Not Tired Of Suffering The Heat?
        </h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-10">
          Every single day in Nigeria, millions of people lose hours of productivity, ruin their
          outfits, damage their health, and carry unnecessary stress — all because of one thing they
          feel powerless to control: the heat.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              title: "NEPA Takes Light At The Worst Time",
              desc: "You are in the middle of work, getting ready, or trying to sleep — and suddenly the fan stops. The heat becomes unbearable within minutes.",
            },
            {
              title: "Outdoor & Commute Heat Is Brutal",
              desc: "In traffic, at markets, at events, in queues — you are soaking in sweat with zero relief. Your appearance suffers. Your mood crashes.",
            },
            {
              title: "Cheap Fans Keep Failing You",
              desc: "You have bought low-quality fans that barely work and break after a few weeks. You feel like there is no real solution out there.",
            },
            {
              title: "The Heat Is Affecting Your Life",
              desc: "Constant heat causes tiredness, stress, irritability, poor sleep, and dehydration. Most people don't realise how much the heat is silently costing them.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-red-50 border border-red-100 rounded-xl p-6">
              <h3 className="font-bold text-lg text-red-800 mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Agitation */}
      <section className="bg-gray-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto space-y-4 text-gray-200 leading-relaxed">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
            Every Day Without A Solution Is A Day You Are Paying For It
          </h2>
          <p className="italic text-gray-300">
            &ldquo;You have probably already spent money on table fans that stopped working. You have
            bought cheap handheld fans that barely produce any breeze and spoilt and broke within
            weeks. And every single time, nothing really solved the problem.&rdquo;
          </p>
          <p>
            Let us be honest. The heat in Nigeria is not just uncomfortable. It is genuinely
            affecting your quality of life every single day and you have simply been accepting it as
            normal.
          </p>
          <p>
            Meanwhile, celebrities, influencers, and top executives always seem put together no
            matter the occasion. They always look fresh, composed, and comfortable. It is not just
            because they have money. It is because they have access to tools that most people have
            not discovered yet.
          </p>
          <p>
            And here is the thing that should genuinely frustrate you. You have been tolerating this
            discomfort for so long, paying for solutions that do not work, while a simple, elegant
            solution has been available all along.
          </p>
          <p className="font-semibold text-white">
            Every day you do not have this, you are losing comfort, losing focus, losing
            confidence, and losing your cool — literally.
          </p>
          <p className="text-yellow-300 font-bold">
            The average Nigerian will spend over ₦100,000+ this year on electricity bills, generator
            fuel, and replacement fans — and still not have reliable cooling. There is a smarter way.
          </p>
        </div>
      </section>

      {/* Product Reveal & Gallery */}
      <section className="max-w-5xl mx-auto px-4 py-14 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
          Meet The Handheld AC Turbo Fan — Premium Cooling In The Palm Of Your Hand
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-8">
          This is not the cheap plastic toy fan you have seen in Alaba or on the roadside. This is a
          completely different class of product — the kind that makes people stop and ask
          &ldquo;where did you get that?&rdquo;
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-14.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-17-727x1024.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-18.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-19-534x1024.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-20-638x1024.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-21.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-22-1-586x1024.jpg",
            "/ac-mini-turbo-fan/ac-turbo-fan-pic-23.jpg",
          ].map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`AC Mini Turbo Fan view ${idx + 1}`}
              className="rounded-xl shadow-md w-full h-56 object-cover"
            />
          ))}
        </div>
        <button
          onClick={() => scrollToForm()}
          className="bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg transition cursor-pointer"
        >
          ORDER NOW AND GET FREE GIFT
        </button>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-10">
            Every Feature Is Designed For The Nigerian Experience
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Instant AC cooling",
                desc: "Unlike every other mini fan that just blows hot air. This turbo fan delivers a strong chilling effect. This is not a gentle breeze — this is real, serious cooling power.",
              },
              {
                title: "Powerful Turbo Airflow",
                desc: "The turbo motor delivers a strong, focused stream of cool air you feel instantly. This is not a gentle breeze — this is real, serious cooling power.",
              },
              {
                title: "Long-Lasting Battery",
                desc: "Charge it once and enjoy hours of continuous use. No light from NEPA? Your power bank keeps you going. Full independence from the grid.",
              },
              {
                title: "USB-C Fast Charging",
                desc: "Charges from your phone charger, power bank, or laptop. One cable you already own. Never be without power again.",
              },
              {
                title: "Whisper Quiet Operation",
                desc: "Use it in a meeting, in church, in a classroom — without drawing attention. No embarrassing noise, just quiet, powerful cooling.",
              },
              {
                title: "Folds Flat, Goes Anywhere",
                desc: "The handle folds completely flat. Slips into your handbag, laptop bag, or large pocket. Genuinely portable in a way most fans are not.",
              },
              {
                title: "Sleek Premium Design",
                desc: 'The modern white and smooth build signals taste and class. The kind of accessory that makes people ask "where did you get that?"',
              },
            ].map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => scrollToForm()}
              className="bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg transition cursor-pointer"
            >
              ORDER NOW AND GET FREE GIFT
            </button>
          </div>
        </div>
      </section>

      {/* Status & Testimonials */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center mb-14">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
              The Premium Choice Among Those Who Refuse to Use Fake Quality
            </h2>
            <p className="text-gray-700 leading-relaxed">
              This fan has become a quiet status symbol. Celebrities, influencers, and top
              executives are seen with it at events, on set, and on the go. Now it is available for
              you — at a fraction of what they pay.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/ac-mini-turbo-fan/turbo-fan-2nd-type-14.webp"
              alt="Turbo Fan Lifestyle"
              className="rounded-xl shadow-md w-full h-56 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/pexels-ketut-subiyanto-4719939-1-683x1024.jpg"
              alt="Cool Lifestyle"
              className="rounded-xl shadow-md w-full h-56 object-cover"
            />
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-2">
          Nigerians Are Already Living Cooler Lives
        </h2>
        <p className="text-center text-gray-600 mb-8">Here are some reviews from customers</p>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "“I was skeptical at first — I have wasted money on cheap fans before. But this one is completely different. The AC cooling effect and the airflow is incredibly strong for something so small. I use it in my office when NEPA takes light and it is a lifesaver.”",
              author: "Chiamaka – LAGOS",
            },
            {
              quote:
                "“My friend had this at a wedding and I was amazed. She looked fresh all night while everyone else was sweating. I ordered mine the same day. Best decision this year. The design is also just beautiful — very premium feel.”",
              author: "Tunde – ABUJA",
            },
            {
              quote:
                "“I travel for work every week and this fan has become a non-negotiable part of my bag. Battery lasts all day, folds flat easily, and it is so quiet I can use it in client meetings. I have recommended it to everyone in my office.”",
              author: "Fatima – PH",
            },
          ].map((t) => (
            <div key={t.author} className="bg-slate-50 rounded-xl p-6 border border-gray-200">
              <div className="text-yellow-500 mb-3">★★★★★</div>
              <p className="text-gray-700 text-sm mb-4 leading-relaxed">{t.quote}</p>
              <p className="font-bold text-gray-900 text-sm">{t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Free Gift */}
      <section className="bg-amber-50 py-14 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">
            If You Order Now You Get This Free Gift
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            You get this FREE pocket size atomizer so you can also carry your favorite perfume
            anywhere you go, that way you can stay smelling nice and rich all day!
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img
              src="/ac-mini-turbo-fan/atomizer-free-gift.avif"
              alt="Free Atomizer Gift"
              className="rounded-xl shadow-md w-full h-52 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/atomizer-free-gift-2.avif"
              alt="Free Atomizer Gift 2"
              className="rounded-xl shadow-md w-full h-52 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/atomizer-free-gift-3.avif"
              alt="Free Atomizer Gift 3"
              className="rounded-xl shadow-md w-full h-52 object-cover"
            />
            <img
              src="/ac-mini-turbo-fan/atomizer-free-gift-4-808x1024.avif"
              alt="Free Atomizer Gift 4"
              className="rounded-xl shadow-md w-full h-52 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="max-w-4xl mx-auto px-4 py-14 text-center">
        <img
          src="/ac-mini-turbo-fan/30-day-money-back-guarantee.png"
          alt="30 Days Money-Back Guarantee"
          className="w-36 h-36 mx-auto mb-6 object-contain"
        />
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">30 Days Money-Back Guarantee</h2>
        <p className="text-gray-700 mb-3 leading-relaxed">
          We stand behind this product with complete confidence. Every Handheld Turbo Fan comes with
          a full quality assurance guarantee. If it does not meet your expectations in build
          quality, airflow power, battery life, or overall performance — contact us and we will make
          it right.
        </p>
        <p className="font-bold text-gray-900">
          Your satisfaction is not negotiable to us. Zero risk. Zero stress. We have got you
          covered.
        </p>
      </section>

      {/* Scarcity */}
      <section className="bg-red-700 text-white py-10 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold mb-3">STOCK IS RUNNING OUT</h2>
          <p className="text-red-100 leading-relaxed">
            This introductory offer will not last. We only have a limited number of units available
            at <span className="font-bold text-white">₦26,000</span>. Once this batch is gone, the
            next batch comes in at the full price of{" "}
            <span className="font-bold text-white">₦35,500</span>. This is not a tactic — it is
            the reality of our stock.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-10">
          Select Your Package
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="border-2 border-gray-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-green-600 transition relative bg-white"
            >
              {pkg.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-xs font-extrabold px-3 py-1 rounded-full">
                  {pkg.badge}
                </span>
              )}
              <div>
                <h3 className="font-extrabold text-xl text-center mb-4">{pkg.title}</h3>
                <div className="text-center mb-6">
                  <span className="text-gray-400 line-through text-lg mr-2">{pkg.oldPrice}</span>
                  <span className="text-3xl font-extrabold text-green-700">{pkg.newPrice}</span>
                </div>
                <ul className="space-y-2 mb-6 text-gray-700 font-medium">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <span className="text-green-600 font-bold">✓</span> {feat}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={() => scrollToForm(pkg.selectValue)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-extrabold py-3 rounded-xl transition cursor-pointer"
              >
                I Want This
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Order Form */}
      <section id="order-form" className="bg-slate-100 py-14 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6">
            Fill the form and Place Your Order
          </h2>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <h3 className="text-xl font-extrabold text-green-800 mb-2">
                Order Received Successfully!
              </h3>
              <p className="text-gray-700 mb-4">
                Thank you, <span className="font-bold">{formData.fullName}</span>! Our team will
                contact you shortly on <span className="font-bold">{formData.phone}</span> to
                confirm your delivery.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-green-700 font-bold underline cursor-pointer"
              >
                Place another order
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Your Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Alternative or WhatsApp Number
                </label>
                <input
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Delivery Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Pls be detailed. Input exact home or office number and address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Local Govt and City/State *
                </label>
                <input
                  type="text"
                  required
                  value={formData.cityState}
                  onChange={(e) => setFormData({ ...formData, cityState: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">
                  Select Package *
                </label>
                <select
                  required
                  value={selectedPackage}
                  onChange={(e) => setSelectedPackage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.selectValue}>
                      {pkg.selectValue}
                    </option>
                  ))}
                </select>
              </div>

              {submitError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-extrabold text-lg py-4 rounded-xl shadow-lg transition cursor-pointer"
              >
                {submitting ? "Submitting..." : "Submit"}
              </button>
            </form>
          )}

          <p className="text-center font-bold text-gray-800 mt-6">
            For bulk orders/further enquiries please call{" "}
            <a href="tel:07012367611" className="text-green-700 underline">
              07012367611
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-14">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3 mb-10">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full text-left px-5 py-4 font-bold text-gray-900 flex justify-between items-center bg-gray-50 hover:bg-gray-100 cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-xl">{openFaq === idx ? "−" : "+"}</span>
              </button>
              {openFaq === idx && (
                <div className="px-5 py-4 text-gray-700 text-sm leading-relaxed bg-white">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center">
          <button
            onClick={() => scrollToForm()}
            className="bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg px-8 py-4 rounded-xl shadow-lg transition cursor-pointer"
          >
            ORDER NOW AND GET FREE GIFT
          </button>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="bg-gray-900 text-gray-400 text-xs text-center py-6 px-4">
        <p className="max-w-3xl mx-auto">
          This site is not a part of the Facebook website, Facebook Inc. It is also not part of the
          Google Website or Alphabet Inc. Additionally, this site is not endorsed by Facebook or
          Google in any way. FACEBOOK and GOOGLE is a trademark of FACEBOOK Inc and ALPHABET INC
          respectively.
        </p>
      </footer>
    </div>
  );
}
