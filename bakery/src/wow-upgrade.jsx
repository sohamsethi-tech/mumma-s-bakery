import { useEffect, useRef, useState } from 'react';

export const WowStyles = () => (
  <style>{`
    @keyframes wowKB{from{transform:scale(1.03)}to{transform:scale(1.15) translate(-1.5%,-1%)}}
    .wow-kb{animation:wowKB 20s ease-in-out infinite alternate}
    @keyframes wowWord{from{transform:translateY(112%) rotate(4deg)}to{transform:none}}
    .wow-word{display:inline-block;transform:translateY(112%);animation:wowWord 1.1s cubic-bezier(.22,1,.36,1) forwards}
    @keyframes wowMarquee{to{transform:translateX(-50%)}}
    .wow-marquee{animation:wowMarquee 40s linear infinite;width:max-content}
    .wow-outline{-webkit-text-stroke:1.2px #4B3028;color:transparent}
    @keyframes wowFloat{50%{transform:translateY(-12px) rotate(1.5deg)}}
    .wow-float{animation:wowFloat 6s ease-in-out infinite}
    @keyframes wowBookLeft{to{transform:rotateY(-158deg)}}
    @keyframes wowBookRight{to{transform:rotateY(158deg)}}
    @keyframes wowBookCopyOut{to{opacity:0;transform:translateY(-12px) scale(.98)}}
    @keyframes wowWrite{from{clip-path:inset(0 100% 0 0);opacity:.25}to{clip-path:inset(0 0 0 0);opacity:1}}
    .wow-book-intro{perspective:1800px;isolation:isolate;background:radial-gradient(ellipse at center,#594035 0%,#30221D 58%,#211713 100%)}
    .wow-book-page{position:absolute;top:0;bottom:0;width:50%;transform-style:preserve-3d;backface-visibility:hidden;box-shadow:inset 0 0 55px rgba(20,10,6,.22)}
    .wow-book-page::after{position:absolute;content:'';inset:24px;border:1px solid rgba(216,195,165,.32);pointer-events:none}
    .wow-book-page-left{left:0;transform-origin:right center;background:linear-gradient(90deg,#211713 0%,#4B3028 82%,#2b1d18 100%);animation:wowBookLeft 1.45s cubic-bezier(.72,0,.22,1) 2.45s forwards}
    .wow-book-page-right{right:0;transform-origin:left center;background:linear-gradient(270deg,#211713 0%,#4B3028 82%,#2b1d18 100%);animation:wowBookRight 1.45s cubic-bezier(.72,0,.22,1) 2.45s forwards}
    .wow-book-spine{position:absolute;top:0;bottom:0;left:50%;z-index:2;width:2px;background:linear-gradient(180deg,transparent,#D8C3A5 18%,#D69B4C 50%,#D8C3A5 82%,transparent);box-shadow:0 0 24px rgba(214,155,76,.35);animation:wowBookCopyOut .35s ease 2.2s forwards}
    .wow-book-copy{animation:wowBookCopyOut .45s ease 2.15s forwards}
    .wow-book-word{display:inline-block;opacity:0;clip-path:inset(0 100% 0 0);animation:wowWrite .9s cubic-bezier(.22,1,.36,1) forwards}
    @keyframes wowSplash{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
    .wow-splash-in{opacity:0;animation:wowSplash .9s cubic-bezier(.22,1,.36,1) .2s forwards}
    .wow-splash-sub{opacity:0;animation:wowSplash .9s cubic-bezier(.22,1,.36,1) .7s forwards}
    @media (prefers-reduced-motion:reduce){.wow-kb,.wow-marquee,.wow-float{animation:none}.wow-word{animation:none;transform:none}.wow-book-intro{display:none!important}}
  `}</style>
);

const hasSeenSplash = () => {
  try { return Boolean(sessionStorage.getItem('mb-splash')); } catch { return false; }
};

const markSplashSeen = () => {
  try {
    sessionStorage.setItem('mb-splash', '1');
    return true;
  } catch {
    return false;
  }
};

export const Splash = () => {
  const [show, setShow] = useState(() => !hasSeenSplash());
  useEffect(() => {
    if (!show) return;
    markSplashSeen();
    const timer = setTimeout(() => setShow(false), 3950);
    return () => clearTimeout(timer);
  }, [show]);
  if (!show) return null;
  return (
    <div className="wow-book-intro fixed inset-0 z-[10000] flex items-center justify-center overflow-hidden text-[#FFFDF9]" aria-hidden="true">
      <div className="wow-book-page wow-book-page-left" />
      <div className="wow-book-page wow-book-page-right" />
      <div className="wow-book-spine" />
      <div className="wow-book-copy relative z-[3] flex flex-col items-center px-6 text-center">
        <div className="font-serif-editorial text-6xl italic leading-[.9] sm:text-8xl">
          <span className="wow-book-word" style={{ animationDelay: '.25s' }}>Mumma&rsquo;s</span>
          <span className="wow-book-word mt-3 block not-italic text-[#EAD8D0]" style={{ animationDelay: '1.05s' }}>Bakery</span>
        </div>
        <span className="mt-6 text-[10px] uppercase tracking-[0.32em] text-[#D8C3A5] sm:text-xs" style={{ opacity: 0, animation: 'wowSplash .7s ease 1.75s forwards' }}>Every bite feels like home</span>
      </div>
    </div>
  );
};

export const ScrollProgress = () => {
  const bar = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement;
      const progress = height.scrollTop / Math.max(1, height.scrollHeight - height.clientHeight);
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div ref={bar} className="fixed left-0 top-0 z-[9999] h-[3px] w-full origin-left scale-x-0 bg-[#D69B4C]" />;
};

const Words = ({ text, delay = 0, className = '' }) => (
  <span className={`block ${className}`}>
    {text.split(' ').map((word, index) => (
      <span key={index} className="mr-[0.25em] inline-block overflow-hidden align-bottom pb-2">
        <span className="wow-word" style={{ animationDelay: `${delay + index * 0.16}s` }}>{word}</span>
      </span>
    ))}
  </span>
);

export const HeroWow = ({ image, sticker, onShop, onCustom, SafeImage, spawnCookieCrumbs }) => {
  const ref = useRef(null);
  const moveFrame = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const section = ref.current;
    const imageElement = section?.querySelector('.wow-kb');
    if (!section || !imageElement || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      imageElement.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);
  const onMove = (event) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const bounds = ref.current.getBoundingClientRect();
    pointer.current = {
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5
    };
    if (moveFrame.current !== null) return;
    moveFrame.current = requestAnimationFrame(() => {
      ref.current?.style.setProperty('--mx', pointer.current.x.toFixed(3));
      ref.current?.style.setProperty('--my', pointer.current.y.toFixed(3));
      moveFrame.current = null;
    });
  };
  const onLeave = () => {
    if (moveFrame.current !== null) cancelAnimationFrame(moveFrame.current);
    moveFrame.current = null;
    ref.current?.style.setProperty('--mx', '0');
    ref.current?.style.setProperty('--my', '0');
  };
  return (
    <section ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="relative flex min-h-[92vh] w-full items-end overflow-hidden bg-[#30221D]" style={{ '--mx': 0, '--my': 0 }}>
      <div className="absolute inset-[-4%]" style={{ transform: 'translate3d(calc(var(--mx)*-18px),calc(var(--my)*-12px),0)', transition: 'transform .4s ease-out' }}>
        <SafeImage src={image} alt="Mumma's Bakery signature cakes" loading="eager" fetchPriority="high" className="wow-kb h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#30221D] via-[#30221D]/45 to-[#30221D]/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(214,155,76,.22),transparent_55%)]" />

      <div className="absolute right-4 top-6 z-20 sm:right-10 sm:top-10" style={{ transform: 'translate3d(calc(var(--mx)*26px),calc(var(--my)*20px),0)' }}>
        {sticker}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 pb-14 pt-32 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-20">
        <div className="max-w-4xl text-[#FFFDF9]">
          <h1 className="font-serif-editorial text-[44px] font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-[104px]">
            <Words text="Made with" />
            <Words text="Mumma's love." delay={0.35} className="font-normal italic text-[#EAD8D0]" />
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#FFFDF9]/85 sm:text-lg">
            Belgian couverture, cultured butter and one 9-year-old sourdough starter. Cakes, cheesecakes and hampers, baked fresh after you order.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
          <button type="button" onClick={(event) => { spawnCookieCrumbs(event); onShop(); }} className="rounded-full border border-[#4B3028] bg-[#EAD8D0] px-9 py-4 text-sm font-semibold text-[#30221D] shadow-[4px_4px_0_#4B3028] transition-all hover:-translate-y-0.5 hover:bg-[#DFC4BA] active:translate-x-px active:translate-y-px active:shadow-none">
            Explore our collection
          </button>
          <button type="button" onClick={(event) => { spawnCookieCrumbs(event); onCustom(); }} className="rounded-full border border-[#FFFDF9]/70 bg-[#FFFDF9]/10 px-9 py-4 text-sm font-semibold text-[#FFFDF9] backdrop-blur-md transition-colors hover:bg-[#FFFDF9] hover:text-[#30221D]">
            Customise your cake
          </button>
        </div>
      </div>
    </section>
  );
};

export const BigMarquee = () => {
  const ref = useRef(null);
  const words = ['Eggless', 'Couverture', 'Sourdough', 'Cheesecake', 'Hampers', 'Fresh daily'];
  const row = [...words, ...words];
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      element.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="overflow-hidden border-b border-[#D8C3A5]/45 bg-[#F8F3EB] py-6" aria-hidden="true">
      <div ref={ref} className="wow-marquee flex w-max items-center gap-10 whitespace-nowrap font-serif-editorial text-6xl italic sm:text-8xl">
        {row.map((word, index) => (
          <span key={index} className="flex items-center gap-10">
            <span className={index % 2 ? 'wow-outline' : 'text-[#4B3028]'}>{word}</span>
            <span className="text-3xl text-[#D69B4C]">&#10043;</span>
          </span>
        ))}
      </div>
    </div>
  );
};

const Count = ({ to, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (time) => {
        const progress = Math.min(1, (time - start) / 1600);
        setCount(Math.round(to * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [to]);
  return <span ref={ref}>{count.toLocaleString('en-IN')}{suffix}</span>;
};

export const StatsBand = () => (
  <section className="bg-[#30221D] py-16 text-[#FFFDF9] lg:py-24">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-4 lg:px-10">
      {[
        { to: 15000, suffix: '+', label: 'celebrations sweetened' },
        { to: 36, suffix: ' hrs', label: 'sourdough fermentation' },
        { to: 27, suffix: '', label: 'layers in every croissant' },
        { to: 100, suffix: '%', label: 'baked after you order' }
      ].map((stat) => (
        <div key={stat.label} className="border-l border-[#D8C3A5]/30 pl-5">
          <div className="font-serif-editorial text-5xl text-[#EAD8D0] sm:text-7xl"><Count to={stat.to} suffix={stat.suffix} /></div>
          <p className="mt-2 text-sm text-[#FFFDF9]/70">{stat.label}</p>
        </div>
      ))}
    </div>
  </section>
);

// eslint-disable-next-line react-refresh/only-export-components
export const useTilt = (max = 7) => {
  const ref = useRef(null);
  const frame = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const onMouseMove = (event) => {
    const element = ref.current;
    if (!element || window.matchMedia('(hover: none)').matches) return;
    pointer.current = { x: event.clientX, y: event.clientY };
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      const bounds = element.getBoundingClientRect();
      const x = (pointer.current.x - bounds.left) / bounds.width - 0.5;
      const y = (pointer.current.y - bounds.top) / bounds.height - 0.5;
      element.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
      frame.current = null;
    });
  };
  const onMouseLeave = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    if (ref.current) ref.current.style.transform = '';
  };
  return { ref, onMouseMove, onMouseLeave };
};