
export default function NordicLitePreview() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const acceptedPayments = ['PayPal','mastercard','VISA','maestro','Apple Pay','Amazon Pay','G Pay','stripe'];
  const TRUSTPILOT_RATING = 4.9;
  const REVIEWS = [
    { name: 'Anna', location: 'Stockholm', quote: 'Nordiciptv.tv has revolutionized how we watch TV. Fantastic selection and flawless streaming.' },
    { name: 'Lars', location: 'Gothenburg', quote: 'Setup took minutes and the quality is outstanding. Sports channels are crystal clear.' },
    { name: 'Maja', location: 'Malmö', quote: 'Great value compared to cable. Tons of international channels and movies.' },
    { name: 'Jonas', location: 'Oslo', quote: 'Support answered within minutes and solved my app issue. Highly recommend.' },
    { name: 'Sofia', location: 'Helsinki', quote: 'Stable streams and 4K works great on my Smart TV.' },
    { name: 'Erik', location: 'Stockholm', quote: 'The best IPTV service I have tried—reliable and easy to use.' },
    { name: 'Nora', location: 'Copenhagen', quote: 'Love the VOD library. New series every week!' },
    { name: 'Oskar', location: 'Bergen', quote: 'Streams don\\u2019t buffer and the channel list is huge. Worth it.' }
  ];

  const CHANNELS = [
    'BBC One','BBC Two','ITV','Channel 4','Channel 5','BBC News','Sky News','Sky Sports','RT\\u00c9 One','RT\\u00c92','Virgin Media One','TG4'
  ];

  const Card = ({ children, className = "" }: any) => (
    <div className={`rounded-2xl border border-slate-700/60 bg-slate-800/60 p-5 ${className}`}>{children}</div>
  );

  const ChannelLogo = ({ name }: any) => {
    const key = (name || '').toLowerCase();
    const base = 'h-12 w-32 rounded-md border border-slate-700/60 bg-slate-900/60 flex items-center justify-center';
    const BBC = (suffix: string, bg: string) => (
      <div className={`${base} ${bg}`}>
        <div className="flex items-center gap-1">
          <span className="bg-black px-1 text-[9px] font-bold text-white">B</span>
          <span className="bg-black px-1 text-[9px] font-bold text-white">B</span>
          <span className="bg-black px-1 text-[9px] font-bold text-white">C</span>
          <span className="ml-1 text-xs font-semibold uppercase tracking-wide">{suffix}</span>
        </div>
      </div>
    );
    if (key === 'bbc one') return BBC('One', 'bg-[#b80f0a]/20');
    if (key === 'bbc two') return BBC('Two', 'bg-[#0d3b3b]/20');
    if (key === 'bbc news') return BBC('News', 'bg-[#b80f0a]/20');
    if (key === 'itv') return (
      <div className={`${base} bg-sky-900/20`}>
        <span className="text-[20px] font-black text-sky-300">itv</span>
      </div>
    );
    if (key === 'channel 4') return (
      <div className={`${base} bg-slate-800/60`}>
        <span className="text-2xl font-black">4</span>
      </div>
    );
    if (key === 'channel 5') return (
      <div className={`${base} bg-slate-800/60`}>
        <span className="text-2xl font-black">5</span>
      </div>
    );
    if (key === 'sky news') return (
      <div className={`${base} bg-slate-800/60`}>
        <span className="mr-1 text-sm font-bold">sky</span>
        <span className="rounded-sm bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase">news</span>
      </div>
    );
    if (key === 'sky sports') return (
      <div className={`${base} bg-slate-800/60`}>
        <span className="mr-1 text-sm font-bold">sky</span>
        <span className="rounded-sm bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase">sports</span>
      </div>
    );
    if (key === 'rt\\u00e9 one') return (
      <div className={`${base} bg-cyan-900/20`}>
        <span className="text-sm font-extrabold tracking-wide">RT\\u00c9</span>
        <span className="ml-1 text-xs font-semibold">One</span>
      </div>
    );
    if (key === 'rt\\u00e92' || key === 'rt\\u00e9 2') return (
      <div className={`${base} bg-teal-900/20`}>
        <span className="text-sm font-extrabold tracking-wide">RT\\u00c9</span>
        <span className="ml-1 text-xs font-semibold">2</span>
      </div>
    );
    if (key === 'virgin media one') return (
      <div className={`${base} bg-red-900/20`}>
        <span className="text-xs font-semibold">Virgin Media</span>
        <span className="ml-1 rounded bg-red-600 px-1 text-[10px] font-bold">One</span>
      </div>
    );
    if (key === 'tg4') return (
      <div className={`${base} bg-black/40`}>
        <span className="rounded bg-black px-1.5 py-0.5 text-xs font-black text-white">TG4</span>
      </div>
    );
    return (
      <div className={base}><span className="text-xs font-semibold">{name}</span></div>
    );
  };

  const BrandIcon = ({ name }: any) => {
    const key = (name || '').toLowerCase();
    const common = { width: 64, height: 16 } as any;
    switch (key) {
      case 'paypal':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <rect x="2" y="2" width="10" height="12" rx="2" fill="#003087"/>
            <rect x="9" y="2" width="10" height="12" rx="2" fill="#3086FF"/>
            <text x="22" y="12" fontSize="9" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#003087">PayPal</text>
          </svg>
        );
      case 'mastercard':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <circle cx="14" cy="8" r="6" fill="#EB001B"/>
            <circle cx="20" cy="8" r="6" fill="#F79E1B" opacity="0.95"/>
            <text x="30" y="11.5" fontSize="9" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#111">mastercard</text>
          </svg>
        );
      case 'visa':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <text x="6" y="12" fontSize="11" fontWeight="700" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#1A1F71">VISA</text>
          </svg>
        );
      case 'maestro':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <circle cx="14" cy="8" r="6" fill="#EB001B"/>
            <circle cx="20" cy="8" r="6" fill="#00A2E5" opacity="0.95"/>
            <text x="30" y="11.5" fontSize="9" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#111">maestro</text>
          </svg>
        );
      case 'apple pay':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <path d="M9.5 3.5c.8-.9 2-.9 2-.9-.1.9-.5 1.6-1 2.1-.6.6-1.3.9-1.9.8-.1-.7.2-1.4.9-2zM7.6 5.6c.5 0 1 .2 1.3.2.3 0 .8-.3 1.5-.3.6 0 1.1.2 1.5.5-.6 1.3-1.4 2.7-2.5 2.7-.5 0-.8-.2-1.2-.2-.4 0-.8.2-1.3.2-1 0-2-1.2-2.2-2.7.7-.2 1.2-.4 1.9-.4z" fill="#111"/>
            <text x="18" y="12" fontSize="10" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#111">Pay</text>
          </svg>
        );
      case 'amazon pay':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <text x="6" y="12" fontSize="10" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#111">pay</text>
            <path d="M6 12c6 3 16 3 24-.5" stroke="#FF9900" strokeWidth="1.5" fill="none"/>
            <path d="M26 10l4 1-3 3" fill="#FF9900"/>
          </svg>
        );
      case 'g pay':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <g transform="translate(4,2)">
              <path d="M6 6a4 4 0 104 4" stroke="#4285F4" strokeWidth="2" fill="none"/>
              <path d="M10 6H6" stroke="#34A853" strokeWidth="2"/>
              <path d="M6 6V2" stroke="#EA4335" strokeWidth="2"/>
              <path d="M6 6l2.8 2.8" stroke="#FBBC05" strokeWidth="2"/>
            </g>
            <text x="22" y="12" fontSize="10" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#111">Pay</text>
          </svg>
        );
      case 'stripe':
        return (
          <svg {...common} viewBox="0 0 64 16">
            <text x="6" y="12" fontSize="10" fontFamily="system-ui,Segoe UI,Helvetica,Arial" fill="#635BFF">stripe</text>
          </svg>
        );
      default:
        return <span className="text-xs text-slate-900 font-semibold">{name}</span>;
    }
  };

  const PayBadge = ({ label }: any) => (
    <div className="h-8 min-w-[90px] rounded-md bg-white px-2 flex items-center justify-center shadow-sm ring-1 ring-slate-200">
      <BrandIcon name={label} />
    </div>
  );

  const PaymentSlot = ({ name }: any) => (
    <div className="h-10 w-24 rounded-md border border-dashed border-slate-600 bg-slate-900/50 text-[10px] text-slate-400 flex items-center justify-center">
      {name}.webp
    </div>
  );

  const StepCard = ({ step, icon, title, description }: any) => (
    <Card className="relative text-center">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-slate-300 text-sm">{description}</p>
      <span className="absolute top-4 right-4 text-xs text-sky-400">Step {step}</span>
    </Card>
  );

  const PriceCard = ({ title, badge, currency = '€', price, oldPrice, saveText, features, accent = false }: any) => (
    <Card className={`${accent ? "ring-2 ring-sky-400/50 border-sky-400/50 bg-sky-900/20" : ""}`}>
      {badge && (
        <span className="inline-flex mb-3 items-center rounded-md bg-sky-400 px-2 py-0.5 text-xs font-semibold text-slate-900">{badge}</span>
      )}
      <h3 className="text-xl font-semibold text-slate-100">{title}</h3>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-4xl font-extrabold text-slate-100">{currency}{price}</div>
      </div>
      {(oldPrice || saveText) && (
        <div className="mt-1 text-sm text-slate-400">
          {oldPrice && <span className="mr-2 line-through opacity-80">{oldPrice}</span>}
          {saveText && <span>{saveText}</span>}
        </div>
      )}
      <button className="mt-4 w-full rounded-xl bg-sky-400 px-4 py-2 font-semibold text-slate-900 hover:brightness-95">Start today!</button>
      <div className="mt-5 text-sm font-semibold text-slate-200">What’s included?</div>
      <ul className="mt-3 space-y-2 text-slate-300 text-sm">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-start gap-2">
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sky-400/50 text-[10px]">✓</span>
            {f}
          </li>
        ))}
      </ul>
    </Card>
  );

  return (
    <div className="min-h-screen bg-[#0b0d12] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0d12]/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 24 24" className="text-sky-400"><path fill="currentColor" d="M12 2l3 7h7l-5.5 4 2.5 7-7-4.5-7 4.5 2.5-7L2 9h7z"/></svg>
            <span className="text-lg font-bold tracking-wide">Nordic Lite</span>
          </div>
          <nav className="hidden gap-6 md:flex text-slate-200/90">
            <button onClick={() => scrollTo('features')}>Features</button>
            <button onClick={() => scrollTo('channels')}>Channels</button>
            <button onClick={() => scrollTo('what-is-iptv')}>IPTV 101</button>
            <button onClick={() => scrollTo('pricing')}>Pricing</button>
            <button onClick={() => scrollTo('faq')}>FAQ</button>
          </nav>
          <button onClick={() => scrollTo('pricing')} className="rounded-xl bg-sky-400 px-4 py-2 font-semibold text-slate-900 md:inline-flex">Get Started</button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-b from-[#0e1321] to-[#0b0d12] py-16">
        <div className="pointer-events-none absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full bg-sky-500/20 blur-3xl"/>
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">Stream Live TV & Sports Without Limits</h1>
            <p className="mt-3 text-slate-300">Instant access to premium channels, series, and events with stable streams and responsive support.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button onClick={() => scrollTo('pricing')} className="rounded-xl bg-sky-400 px-5 py-3 font-semibold text-slate-900">Choose Your Plan</button>
              <button onClick={() => scrollTo('channels')} className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-100">See Channels</button>
            </div>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400"/>99.9% Uptime</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400"/>No long-term contracts</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-sky-400"/>Easy setup in minutes</li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-video w-full rounded-2xl border border-slate-700/60 bg-slate-900/60 p-3">
              <div className="h-full w-full rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{backgroundImage:'radial-gradient(circle at 20% 20%, #38bdf8 0, transparent 40%), radial-gradient(circle at 80% 30%, #60a5fa 0, transparent 35%)'}} />
                <div className="absolute bottom-3 right-3 rounded-md bg-slate-800/70 px-2 py-1 text-xs">Device Preview</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Why Choose Us</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card><h3 className="text-lg font-semibold">Live Sports</h3><p className="mt-2 text-slate-300">Catch every match and event with smooth, high-bitrate streams.</p></Card>
            <Card><h3 className="text-lg font-semibold">Huge Library</h3><p className="mt-2 text-slate-300">Thousands of channels, movies, and series from around the world.</p></Card>
            <Card><h3 className="text-lg font-semibold">Fast Support</h3><p className="mt-2 text-slate-300">Real people ready to help via chat or email when you need it.</p></Card>
            <Card><h3 className="text-lg font-semibold">Multi-Device</h3><p className="mt-2 text-slate-300">Works on Smart TVs, FireStick, Android, iOS, PC, and more.</p></Card>
          </div>
        </div>
      </section>

      <section id="channels" className="bg-[#121623] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Popular Channels</h2>
          <p className="mt-2 text-center text-slate-400">UK & Ireland highlights (for illustration). Replace with your licensed logos.</p>
          <div className="mt-8 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 md:grid-cols-6">
            {CHANNELS.map((c) => (
              <ChannelLogo key={c} name={c} />
            ))}
          </div>
        </div>
      </section>

      <section id="what-is-iptv" className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <span className="inline-block rounded-full border border-sky-500/40 bg-slate-900/60 px-3 py-1 text-xs text-sky-300">IPTV in Sweden</span>
          <h2 className="mt-3 text-4xl font-extrabold">What is IPTV and How Does It Work?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">IPTV may sound technical, but it's actually very simple. Here's a fast overview so you can enjoy modern TV today.</p>
          <div className="mx-auto mt-8 grid gap-6 md:grid-cols-3">
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.06)_1px,_transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-2xl"/>
              <div className="relative">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="M8 20h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                </div>
                <h3 className="text-xl font-semibold">What is IPTV?</h3>
                <hr className="my-3 border-slate-700/60" />
                <p className="text-slate-300">Internet Protocol Television means TV delivered over the internet. No satellite or cable—channels and on‑demand shows stream straight to your device.</p>
              </div>
            </Card>
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.06)_1px,_transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-2xl"/>
              <div className="relative">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6"/><path d="M10 8l6 4-6 4V8z" fill="currentColor"/></svg>
                </div>
                <h3 className="text-xl font-semibold">How do I get started?</h3>
                <hr className="my-3 border-slate-700/60" />
                <p className="text-slate-300">Order a plan and receive your personal playlist (M3U/portal). Install any IPTV app on Smart TV, mobile, tablet, or box—paste the link—start watching in minutes.</p>
              </div>
            </Card>
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.06)_1px,_transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-2xl"/>
              <div className="relative">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.3 1.1 6.1L12 17.8 6.4 20l1.1-6.1L3 9.6l6.2-.9L12 3z"/></svg>
                </div>
                <h3 className="text-xl font-semibold">Why it's better</h3>
                <hr className="my-3 border-slate-700/60" />
                <p className="text-slate-300">Huge channel lineup, thousands of movies/series (VOD), 4K quality, and watch anywhere—at a fraction of traditional TV pricing.</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section id="steps" className="bg-[#121623] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Getting Started is Simple</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <StepCard step="1" title="Place your order" description="After placing your order, receive IPTV subscription details in max 20 minutes via email or WhatsApp." icon={<svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M7 4h-2l-3 7v2h2l3-7h11l3 7h2v-2l-3-7h-13zM1 15v2h2l3-7h11l3 7h2v-2l-3-7h-13l-3 7h-2z"/></svg>} />
            <StepCard step="2" title="Installation" description="Follow the setup instructions for your device. Our support team is available for help. Install takes 1–2 minutes." icon={<svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19.14,12.94a7.14,7.14,0,1,1-14.28,0,7.14,7.14,0,0,1,14.28,0Z"/><path d="M12,7.86a4.14,4.14,0,1,0,4.14,4.14A4.14,4.14,0,0,0,12,7.86Z"/></svg>} />
            <StepCard step="3" title="Watch & enjoy" description="Start watching your favorite shows and movies instantly with seamless streaming." icon={<svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"/><path d="M8 20h8"/></svg>} />
          </div>
        </div>
      </section>

      <section id="why" className="py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-2">
          <div>
            <div className="rounded-2xl border border-sky-500/40 bg-slate-900/60 p-4 shadow-[0_0_0_3px_rgba(56,189,248,0.15)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky-400/60">✓</span>
                <div className="flex gap-2">
                  {['VISA','MasterCard','Discover','AmEx'].map((b)=> (
                    <div key={b} className="h-8 w-14 rounded-md border border-slate-700/60 bg-slate-800/60 text-[10px] flex items-center justify-center">{b}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-slate-700/70 bg-slate-800/60 p-4">
              <div className="flex items-center justify-between text-sm text-slate-300"><span>payment options</span><span className="text-slate-400">+ more</span></div>
              <div className="mt-3 space-y-3">
                {[
                  {name:'PayPal', badge:'PayPal'},
                  {name:'Credit/Debit Card', badge:'\\ud83d\\udcb3'},
                  {name:'Google Pay', badge:'G Pay'},
                  {name:'Apple Pay', badge:'\\uf8ff Pay'},
                ].map((o)=> (
                  <div key={o.name} className="flex items-center justify-between rounded-xl bg-slate-900/50 px-4 py-3">
                    <span className="text-slate-200">{o.name}</span>
                    <span className="text-slate-300 font-semibold">{o.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="self-center">
            <h2 className="text-4xl font-extrabold leading-tight">Why choose<span className="block">Nordic IPTV?</span></h2>
            <p className="mt-3 text-slate-300">Choose Nordic IPTV for a premium IPTV experience you'll love!</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
              <li><span className="font-semibold">24/7 Swedish support:</span> Professional help in Swedish via WhatsApp and email.</li>
              <li><span className="font-semibold">Secure payment methods:</span> Pay by credit card, debit card or PayPal. Anonymous payment available via our built-in VPN.</li>
            </ul>
            <button onClick={() => scrollTo('pricing')} className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-800/60 px-5 py-3">Discover more! <span>›</span></button>
          </div>
        </div>
      </section>

      <section id="devices" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Works on Your Devices</h2>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            {['Smart TV','Android / iOS','FireStick','MAG','Windows / Mac'].map((d) => (
              <li key={d} className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-slate-200">{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="pricing" className="bg-gradient-to-b from-[#0e1321] to-[#0b0d12] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Plans & Pricing</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            <PriceCard title="12 months" badge="+ 3 months free" currency="€" price="56.99" accent features={["+30,000 Live channels","+150,000 movies & series","All Sports Channels","All PPV Events","4K/FHD/HD Quality","99.9% server availability","Support for all devices","No buffering, no freezing","Catch Up (Up To 3 Days)","TV Guide EPG","Automatic Updates (Free)","Instant Support 24/7","No Hidden Fees","Xtream Codes / M3U / MAG","Instant Service Activation"]} />
            <PriceCard title="24 months" badge="+ 3 months free" currency="€" price="79" features={["+30,000 Live channels","+150,000 movies & series","All Sports Channels","All PPV Events","4K/FHD/HD Quality","99.9% server availability","Support for all devices","No buffering, no freezing","Catch Up (Up To 3 Days)","TV Guide EPG","Automatic Updates (Free)","Instant Support 24/7","No Hidden Fees","Xtream Codes / M3U / MAG","Instant Service Activation"]} />
            <PriceCard title="3 months" currency="€" price="29.99" features={["+30,000 Live channels","+150,000 movies & series","All Sports Channels","All PPV Events","4K/FHD/HD Quality","99.9% server availability","Support for all devices","No buffering, no freezing","Catch Up (Up To 3 Days)","TV Guide EPG","Automatic Updates (Free)","Instant Support 24/7","No Hidden Fees","Xtream Codes / M3U / MAG","Instant Service Activation"]} />
            <PriceCard title="6 months" currency="€" price="42" features={["+30,000 Live channels","+150,000 movies & series","All Sports Channels","All PPV Events","4K/FHD/HD Quality","99.9% server availability","Support for all devices","No buffering, no freezing","Catch Up (Up To 3 Days)","TV Guide EPG","Automatic Updates (Free)","Instant Support 24/7","No Hidden Fees","Xtream Codes / M3U / MAG","Instant Service Activation"]} />
          </div>
        </div>
      </section>

      <section id="faq" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold">Frequently Asked Questions</h2>
          <div className="mx-auto mt-6 max-w-3xl space-y-3">
            {[
              {q: 'What is IPTV?', a: 'IPTV delivers television over the internet instead of satellite or cable.'},
              {q: 'Do I need special hardware?', a: 'No. A stable internet connection and a compatible app or device are enough.'},
              {q: 'Can I cancel?', a: 'Yes, subscriptions are flexible and you can cancel anytime before renewal.'},
            ].map((f, i) => (
              <details key={i} className="group rounded-2xl border border-slate-700/60 bg-slate-800/60 p-4">
                <summary className="cursor-pointer list-none text-lg font-semibold">{f.q}</summary>
                <p className="mt-2 text-slate-300">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="trustpilot" className="bg-[#0f131c] py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <span className="inline-block rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-1 text-xs text-slate-300">Testimonials about Nordic IPTV</span>
          <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">What Our Customers Say about Nordic IPTV</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">We are proud to have satisfied customers across the Nordics. Here are some of their reviews of our Nordic IPTV service.</p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-200/15 px-3 py-1 text-sm text-emerald-300 ring-1 ring-emerald-400/30">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#00B67A"><path d="M12 2l2.5 7.5H22l-6 4.3 2.3 7.2L12 16.5l-6.3 4.5 2.3-7.2-6-4.3H10z"/></svg>
            <span className="font-semibold">{TRUSTPILOT_RATING}★</span>
            <span className="text-emerald-200/90">Trustpilot</span>
          </div>
          <div id="tp-slider" className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth">
            {REVIEWS.map((r, i) => (
              <figure key={i} className="snap-center shrink-0 w-[90%] sm:w-[70%] md:w-[55%] lg:w-[45%] xl:w-[33%] rounded-3xl border border-slate-700/60 bg-slate-900/70 p-6 text-left">
                <div className="mb-3 flex items-center gap-2 text-emerald-400">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#00B67A"><path d="M12 2l2.5 7.5H22l-6 4.3 2.3 7.2L12 16.5l-6.3 4.5 2.3-7.2-6-4.3H10z"/></svg>
                  <span className="text-xs">Verified review</span>
                </div>
                <blockquote className="text-lg md:text-xl text-slate-100">“{r.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-slate-300">
                  <span className="font-semibold text-slate-200">{r.name}</span>
                  <span className="text-slate-400"> — from {r.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button onClick={() => { const el = document.getElementById('tp-slider') as HTMLElement | null; if (!el) return; el.scrollBy({ left: -el.clientWidth * 0.9, behavior: 'smooth' }); }} className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm">Prev</button>
            <button onClick={() => { const el = document.getElementById('tp-slider') as HTMLElement | null; if (!el) return; el.scrollBy({ left: el.clientWidth * 0.9, behavior: 'smooth' }); }} className="rounded-full border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm">Next</button>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {REVIEWS.map((_, i) => (
              <button key={i} aria-label={`Go to review ${i+1}`} onClick={() => { const el = document.getElementById('tp-slider') as any; if (!el) return; const child = el.children[i]; if (child && child.scrollIntoView) child.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }} className="h-2 w-2 rounded-full bg-slate-600 hover:bg-slate-400" />
            ))}
          </div>
        </div>
      </section>

      <section id="cta-banner" className="py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-[2rem] border border-slate-700/70 bg-gradient-to-b from-[#151a28] to-[#0f1421] p-10 text-center">
            <div className="pointer-events-none mx-auto h-px w-full bg-gradient-to-r from-transparent via-slate-700/40 to-transparent"/>
            <div className="relative mx-auto mt-2 grid place-items-center bg-[radial-gradient(circle,_rgba(255,255,255,0.06)_1px,_transparent_1px)] [background-size:16px_16px] rounded-[1.5rem] p-8">
              <h2 className="text-4xl font-extrabold md:text-5xl">Experience the Difference with<span className="block">Nordic IPTV</span></h2>
              <p className="mx-auto mt-3 max-w-2xl text-slate-300">Don't wait — order your IPTV subscription today and discover what makes us the best on the market!</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button onClick={() => scrollTo('pricing')} className="rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-900">Start streaming today!</button>
                <a href="#contact" className="rounded-full border border-slate-700 bg-slate-800/60 px-6 py-3">contact us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to watch?</h2>
          <p className="mt-2 text-slate-300">Pick a plan and we’ll send setup instructions instantly.</p>
          <a href="mailto:sales@example.com" className="mt-5 inline-block rounded-2xl bg-sky-400 px-6 py-3 font-semibold text-slate-900">Order Now</a>
        </div>
      </section>

      <footer className="border-t border-slate-800/80 bg-[#0c111b] py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:grid-cols-3">
          <div>
            <div className="flex items-start gap-4">
              <div className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-500/15">
                <svg width="26" height="26" viewBox="0 0 24 24" className="text-sky-400"><path fill="currentColor" d="M3 5l8 7-8 7V5zm9 0l9 7-9 7V5z"/></svg>
              </div>
              <div>
                <p className="text-slate-300">Subscribe to our <span className="font-semibold text-slate-200">newsletter</span></p>
                <div className="mt-3 flex w-full max-w-sm overflow-hidden rounded-2xl ring-1 ring-slate-700">
                  <input type="email" placeholder="Your email" className="w-full bg-slate-900/50 px-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none" />
                  <button className="whitespace-nowrap bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-900">Submit</button>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Contact us</h4>
            <p className="mt-2 text-slate-300">Please contact us for further questions or clarifications.</p>
            <div className="mt-4 space-y-2 text-slate-200">
              <a className="flex items-center gap-2" href="mailto:support@nordiciptv.tv">
                <svg width="16" height="16" viewBox="0 0 24 24" className="text-sky-400"><path fill="currentColor" d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2v.01L12 13 4 6.01V6h16z"/></svg>
                support@nordiciptv.tv
              </a>
              <a className="block" href="tel:+19295909316">+1 (929) 590 9316</a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold">Quick links</h4>
            <ul className="mt-2 space-y-2 text-slate-300">
              <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Nordic IPTV</button></li>
              <li><button onClick={() => scrollTo('pricing')}>Pricing</button></li>
              <li><button onClick={() => scrollTo('features')}>Our Services</button></li>
              <li><button onClick={() => scrollTo('why')}>Benefits</button></li>
              <li><button onClick={() => scrollTo('contact')}>Contact us</button></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl px-4">
          <div className="mb-2 text-center text-xs text-slate-400">Accepted payments — replace boxes with your .webp logos</div>
          <div className="grid grid-cols-2 justify-items-center gap-3 sm:grid-cols-4 lg:grid-cols-8">
            {acceptedPayments.map((p) => (
              <PaymentSlot key={p} name={p} />
            ))}
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-slate-800/80 px-4 pt-6 text-sm text-slate-400 md:flex-row">
          <div>© Nordic IPTV 2011–{new Date().getFullYear()} All rights reserved.</div>
          <ul className="flex flex-wrap items-center gap-5">
            <li><a href="#">Terms and conditions</a></li>
            <li><a href="#">Privacy policy</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
          <div className="flex items-center gap-3">
            <a href="#" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-slate-300"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3l18 18M21 3L3 21"/></svg></a>
            <a href="#" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-slate-300"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 22v-9h3l1-4h-4V7a1 1 0 0 1 1-1h3V2h-3a5 5 0 0 0-5 5v2H6v4h3v9h4z"/></svg></a>
            <a href="#" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-slate-300"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg></a>
            <a href="#" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 text-slate-300"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 12.04A8 8 0 1 1 4 19.2L3 22l3-1a8 8 0 1 0 14-8.96zM7.9 8.6c.2-.4.3-.5.7-.5h.6c.2 0 .4 0 .5.4.2.5.5 1 .6 1.1.1.2.1.3 0 .4l-.3.4c-.2.2-.3.3-.1.6.2.3.9 1.4 2 2 1 .6 1.2.5 1.4.3l.5-.6c.1-.1.3-.1.5 0 .3.1 1.3.6 1.3.7.2.1.3.3.2.6-.2.4-.8 1.1-1.6 1.1-.4 0-1.2-.1-2.6-.9-1.4-.8-2.5-2.3-2.6-2.4-.1-.1-.6-.8-.6-1.5 0-.6.3-1 .4-1.1z"/></svg></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
