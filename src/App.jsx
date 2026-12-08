import { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";
import "./App.css";

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`

const clinics = [
  { src: asset("/assets/clinic-1.svg"), width: 180, height: 39.195 },
  { src: asset("/assets/clinic-2.svg"), width: 131, height: 72.9774 },
  { src: asset("/assets/clinic-3.svg"), width: 208, height: 37.8989 },
  { src: asset("/assets/clinic-4.svg"), width: 186, height: 44.7035 },
  { src: asset("/assets/clinic-5.svg"), width: 212.559, height: 51.1497 },
  { src: asset("/assets/clinic-6.svg"), width: 169, height: 75 },
  { src: asset("/assets/clinic-7.svg"), width: 228, height: 52 },
  { src: asset("/assets/clinic-8.svg"), width: 213, height: 53 },
  { src: asset("/assets/clinic-9.svg"), width: 173, height: 87 },
  { src: asset("/assets/clinic-10.svg"), width: 133, height: 65 },
];

const metrics = [
  {
    title: "EMI Approvals in seconds",
    note: "Patients get a decision at your counter, often within a minute.",
    icon: asset("/assets/approved.svg"),
  },
  {
    title: "Multiple lenders",
    note: "One application is matched across lenders, so more patients qualify.",
    icon: asset("/assets/lenders.svg"),
  },
  {
    title: "Digital and paperless",
    note: "Patients apply on their phone. No forms, and no app to download.",
    icon: asset("/assets/digital.svg"),
  },
  {
    title: "Gets paid faster",
    note: "You receive the full amount upfront, within 24–48 hours.",
    icon: asset("/assets/payout.svg"),
  },
];

const flow = [
  {
    title: "Patient scans the QR",
    body: "at your counter, with their phone. No app to download.",
    image: asset("/assets/qr-board.jpg"),
    alt: "CarePay no-cost EMI QR stand",
  },
  {
    title: "Approved with just 4 details",
    body: "the patient shares 4 basic details, gets approved, and chooses how many months to pay over.",
    lottie: asset("/assets/careena-1.json"),
  },
  {
    title: "Patient pays monthly",
    body: "treatment starts right away, with easy monthly instalments and no-cost EMI where available.",
    image: asset("/assets/consumer-app.svg"),
    alt: "CarePay app showing a monthly payment plan",
    glow: true,
  },
  {
    title: "You get paid upfront",
    body: "the amount reaches your bank account within 24–48 hours, matched to the procedure for easy accounting.",
    image: asset("/assets/blob-gray.svg"),
    alt: "",
  },
];

const setupSteps = [
  {
    n: "1",
    title: "Verify & Setup",
    body: "our onboarding team verifies your account and sets up your plans with you.",
  },
  {
    n: "2",
    title: "Training for your team",
    body: "a [30]-minute session run by your onboarding manager. You get your QR standee and Paylink.",
  },
  {
    n: "3",
    title: "Lenders are assigned",
    body: "matched to your treatments and ticket sizes, with no separate agreements to sign.",
  },
  {
    n: "4",
    title: "Go live",
    body: "offer no-cost EMI to your next patient. The team stays on call through the first week and also supports when you needed.",
  },
];

const lenders = [
  { src: asset("/assets/lender-10.png"), alt: "HDFC Bank" },
  { src: asset("/assets/lender-11.png"), alt: "ICICI Bank" },
  { src: asset("/assets/lender-12.png"), alt: "Razorpay" },
  { src: asset("/assets/lender-13.png"), alt: "Juspay" },
  { src: asset("/assets/lender-14.png"), alt: "Findoc" },
  { src: asset("/assets/lender-9.png"), alt: "PayU" },
  { src: asset("/assets/lender-16.png"), alt: "Fibe" },
  { src: asset("/assets/lender-15.png"), alt: "Zype" },
];

const productLinks = [{ href: "#hope", label: "HopeGuard" }];

function Header() {
  const [open, setOpen] = useState(null);
  const [menu, setMenu] = useState(false);

  function toggle(name) {
    setOpen((current) => (current === name ? null : name));
  }

  return (
    <header className="header">
      <div className="header-bar">
        <a className="brand" href="#top">
          <img src={asset("/assets/logo.png")} width="119" height="29" alt="CarePay" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menu}
          aria-controls="site-nav"
          onClick={() => setMenu((value) => !value)}
        >
          {menu ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={menu ? "nav open" : "nav"} aria-label="Primary">
          <Menu
            label="Products"
            open={open === "products"}
            onToggle={() => toggle("products")}
            links={productLinks}
            onNavigate={() => {
              setOpen(null);
              setMenu(false);
            }}
          />
          <a href="#how" onClick={() => setMenu(false)}>
            How it works
          </a>
          <a href="#why" onClick={() => setMenu(false)}>
            Why Carepay
          </a>
        </nav>
      </div>
    </header>
  );
}

function Menu({ label, open, onToggle, links, onNavigate }) {
  return (
    <div className={open ? "menu is-open" : "menu"}>
      <button type="button" aria-expanded={open} onClick={onToggle}>
        {label}
        <img src={asset("/assets/icon-chevron.svg")} width="14" height="14" alt="" />
      </button>
      {open && (
        <div className="menu-panel" role="group" aria-label={label}>
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={onNavigate}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Recover the revenue that walks out after every consultation</h1>
        <p>
          Patients who leave over the price can now pay with no-cost EMI. CarePay approves them
          in minutes, at your counter, and pays you the full amount upfront.
        </p>
        <div className="actions">
          <a className="btn btn-primary" href="#demo">
            Book a demo
          </a>
          <a className="btn btn-text" href="#how">
            See how it works
          </a>
        </div>
        <ul className="proof">
          <li>
            <img src={asset("/assets/icon-tick.svg")} width="20" height="20" alt="" />
            Approval in 30 Seconds
          </li>
          <li>
            <img src={asset("/assets/icon-tick-2.svg")} width="20" height="20" alt="" />
            Multiple Lenders
          </li>
          <li>
            <img src={asset("/assets/icon-tick-2.svg")} width="20" height="20" alt="" />
            70-80% Approval rate
          </li>
        </ul>
      </div>
      <div className="hero-art">
        <img
          src={asset("/assets/hero.png")}
          width="1084"
          height="678"
          alt="A patient scans a CarePay QR code at a clinic reception desk"
        />
        <div className="paid">
          <img src={asset("/assets/icon-paid.svg")} width="20" height="20" alt="" />
          <span>Payment done!</span>
        </div>
      </div>
      <div className="hero-fade" aria-hidden="true" />
    </section>
  );
}

function Clinics() {
  return (
    <section className="section clinics" aria-labelledby="clinics-title">
      <h2 id="clinics-title">Trusted by leading clinics</h2>
      <ul>
        {clinics.map((logo) => (
          <li key={logo.src}>
            <img src={logo.src} width={logo.width} height={logo.height} alt="" />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Why() {
  const frame = useRef(null);
  const [index, setIndex] = useState(0);
  const [layout, setLayout] = useState({ step: 0, max: 0 });

  useEffect(() => {
    const el = frame.current;
    if (!el) return undefined;
    const measure = () => {
      const cards = [...el.querySelectorAll("article")];
      if (!cards.length) return;
      const first = cards[0].getBoundingClientRect();
      const last = cards[cards.length - 1].getBoundingClientRect();
      const step = cards.length > 1 ? cards[1].getBoundingClientRect().left - first.left : first.width;
      const trackWidth = last.right - first.left;
      const max = Math.max(0, trackWidth - el.clientWidth);
      setLayout((current) => (current.step === step && current.max === max ? current : { step, max }));
      setIndex((current) => Math.min(current, step > 0 ? Math.ceil(max / step - 0.01) : 0));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const card of el.querySelectorAll("article")) observer.observe(card);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const lastIndex = layout.step > 0 ? Math.ceil(layout.max / layout.step - 0.01) : 0;
  const shift = Math.min(index * layout.step, layout.max);

  function move(direction) {
    setIndex((current) => Math.min(lastIndex, Math.max(0, current + direction)));
  }

  return (
    <section className="section why" id="why" aria-labelledby="why-title" aria-roledescription="carousel">
      <div className="why-head">
        <h2 id="why-title">Why 3,000+ clinics switched to CarePay.</h2>
        <div className="carousel-controls">
          <button type="button" className="carousel-btn prev" aria-label="Previous" onClick={() => move(-1)} disabled={index === 0}>
            <img src={asset("/assets/icon-chevron.svg")} alt="" />
          </button>
          <button type="button" className="carousel-btn next" aria-label="Next" onClick={() => move(1)} disabled={index >= lastIndex}>
            <img src={asset("/assets/icon-chevron.svg")} alt="" />
          </button>
        </div>
      </div>
      <div className="metric-scroller" ref={frame}>
        <div className="metric-track" style={{ transform: `translateX(${-shift}px)` }}>
          {metrics.map((metric) => (
            <article key={metric.title}>
              {metric.icon && (
                <div className="metric-icon">
                  <img src={metric.icon} alt="" />
                </div>
              )}
              <h3>{metric.title}</h3>
              {metric.note && <p>{metric.note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: "+40%", label: "Increase in merchant profitability" },
  { value: "59s", label: "average approval time" },
  { value: "25k+", label: "clinics reachable via partners" },
  { value: "$20Mn", label: "Yearly Transactions on the platform" },
];

function Scale() {
  const statsRef = useRef(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("is-inview", entry.isIntersecting);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section scale" id="scale" aria-labelledby="scale-title">
      <h2 id="scale-title">Proven at scale</h2>
      <dl className="stats" ref={statsRef}>
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt>{stat.value}</dt>
            <dd>{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function FlowLottie({ src }) {
  const ref = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const animation = lottie.loadAnimation({
      container: ref.current,
      renderer: "svg",
      loop: !reduced,
      autoplay: !reduced,
      path: src,
    });
    return () => animation.destroy();
  }, [src]);

  return <div className="flow-lottie" ref={ref} aria-hidden="true" />;
}

function FlowCard({ step }) {
  const photo = step.image?.endsWith(".jpg");
  return (
    <>
      <div className="flow-copy">
        <h3>{step.title}</h3>
        <p>{step.body}</p>
      </div>
      {step.lottie || step.glow ? <div className="flow-glow" aria-hidden="true" /> : null}
      {step.lottie ? (
        <FlowLottie src={step.lottie} />
      ) : (
        <img
          className={photo ? "qr-stand" : step.glow ? "flow-phone" : undefined}
          src={step.image}
          width={photo ? 1024 : step.glow ? 395 : 589}
          height={photo ? 768 : step.glow ? 832 : 617}
          alt={step.alt}
        />
      )}
    </>
  );
}

function How() {
  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <p className="eyebrow">How it works</p>
      <h2 id="how-title">Affordable for patients. Upfront for you.</h2>
      <div className="flow">
        {flow.map((step) => (
          <article key={step.title}>
            <FlowCard step={step} />
          </article>
        ))}
      </div>
    </section>
  );
}

function HowStack() {
  const deck = useRef(null);

  useEffect(() => {
    const root = deck.current;
    if (!root) return undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    const update = () => {
      frame = 0;
      const reduce = motion.matches;
      const cards = [...root.querySelectorAll(".stack-card")];
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) {
          card.style.transform = "";
          return;
        }
        const stickyTop = parseFloat(getComputedStyle(card.parentElement).top) || 0;
        const gap = next.getBoundingClientRect().top - stickyTop;
        const progress = 1 - Math.min(1, Math.max(0, gap / card.offsetHeight));
        const scale = 1 - progress * 0.08;
        card.style.transform = reduce || scale > 0.999 ? "" : `scale(${scale.toFixed(4)})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section how how-stack" aria-labelledby="how-stack-title">
      <p className="eyebrow">How it works</p>
      <h2 id="how-stack-title">Affordable for patients. Upfront for you.</h2>
      <div className="flow stack" ref={deck}>
        {flow.map((step, index) => (
          <article key={step.title} style={{ zIndex: index + 1 }}>
            <div className="stack-card">
              <FlowCard step={step} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Setup() {
  return (
    <section className="section setup" aria-labelledby="setup-title">
      <p className="eyebrow">Setup</p>
      <h2 id="setup-title">Our team sets you up. You just start offering EMI.</h2>
      <ol>
        {setupSteps.map((step) => (
          <li key={step.n}>
            <div className="step-title">
              <span>{step.n}</span>
              <h3>{step.title}</h3>
            </div>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

const quotes = [
  {
    quote:
      "CarePay helps us offer patients the flexibility to pay in parts, so they can focus on their care, not the upfront cost.",
    name: "Logesh Kumar",
    role: "Founder, Acme Hair Clinic",
  },
  {
    quote:
      "CarePay helps us offer patients the flexibility to pay in parts, so they can focus on their care, not the upfront cost.",
    name: "Logesh Kumar",
    role: "Founder, Acme Hair Clinic",
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const last = quotes.length - 1;

  function move(direction) {
    setIndex((current) => Math.min(last, Math.max(0, current + direction)));
  }

  return (
    <section className="section quotes" aria-labelledby="quotes-title" aria-roledescription="carousel">
      <h2 id="quotes-title">Hear it from our customers</h2>
      <div className="quote-card">
        <button
          type="button"
          className="carousel-btn prev"
          aria-label="Previous testimonial"
          onClick={() => move(-1)}
          disabled={index === 0}
        >
          <img src={asset("/assets/icon-chevron.svg")} alt="" />
        </button>
        <div className="quote-viewport">
          <div className="quote-track" style={{ transform: `translateX(${-index * 100}%)` }}>
            {quotes.map((item, itemIndex) => (
              <figure key={itemIndex} aria-hidden={itemIndex !== index || undefined}>
                <img className="quote-mark" src={asset("/assets/icon-quote.svg")} width="48" height="48" alt="" />
                <blockquote>“{item.quote}”</blockquote>
                <img className="avatar" src={asset("/assets/avatar.svg")} width="64" height="64" alt="" />
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="quote-dots" aria-hidden="true">
          {quotes.map((item, dot) => (
            <span key={item.role + dot} className={dot === index ? "is-active" : undefined} />
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn next"
          aria-label="Next testimonial"
          onClick={() => move(1)}
          disabled={index >= last}
        >
          <img src={asset("/assets/icon-chevron.svg")} alt="" />
        </button>
      </div>
    </section>
  );
}

function LenderRow({ hidden = false }) {
  return (
    <ul className="lender-group" aria-hidden={hidden || undefined}>
      {lenders.map((logo) => (
        <li key={`${logo.src}-${hidden ? "copy" : "main"}`}>
          <img src={logo.src} alt={hidden ? "" : logo.alt} />
        </li>
      ))}
    </ul>
  );
}

function Lenders() {
  return (
    <section className="section lenders" aria-labelledby="lenders-title">
      <div className="lender-copy">
        <p className="eyebrow">Lenders & compliance</p>
        <h2 id="lenders-title">Regulated lenders. Transparent terms.</h2>
        <p>
          Every loan is issued by an RBI-regulated bank or NBFC. Patients see the lender&apos;s
          name, the full cost and the repayment schedule before they agree. CarePay is a
          technology platform, not a lender.
        </p>
      </div>
      <div className="lender-slider">
        <div className="lender-track">
          <LenderRow />
          <LenderRow hidden />
        </div>
      </div>
      <div className="compliance-note">
        <div className="compliance-badges">
          <img src={asset("/assets/iso.png")} width="88" height="88" alt="ISO 27001 certified" />
          <img src={asset("/assets/soc%20.png")} width="88" height="88" alt="AICPA SOC" />
          <img src={asset("/assets/PCI.png")} width="110" height="88" alt="PCI DSS compliant" />
        </div>
        <p>Enterprise-grade security and regulatory compliance you can trust</p>
      </div>
    </section>
  );
}

function HopeGuard() {
  return (
    <section className="hope" id="hope" aria-labelledby="hope-title">
      <div>
        <div className="hope-brand">
          <img src={asset("/assets/hopeguard-mark.svg")} width="29" height="38" alt="" />
          <p>HopeGuard</p>
        </div>
        <h2 id="hope-title">See how many more patients you could say yes to the treatments</h2>
        <p>
          HopeGuard combines affordability and refund protection to help clinics convert patient
          intent into more IVF cycles.
        </p>
        <a className="btn btn-primary" href="#demo">
          Learn more
        </a>
      </div>
      <img
        className="hope-art"
        src={asset("/assets/hopeguard.png")}
        width="904"
        height="724"
        alt="A clinician talks with a couple about starting a family"
      />
    </section>
  );
}

const faqs = [
  {
    question: "What is CarePay?",
    answer:
      "CarePay lets your patients pay for treatment in monthly instalments, often as no-cost EMI, while you get the full amount upfront. We work with RBI-regulated banks and NBFCs to offer the loans. CarePay is a technology platform, not a lender.",
  },
  {
    question: "Which clinics can use CarePay?",
    answer:
      "Clinics offering elective and planned care: dental, IVF and fertility, skin and hair, eye care, cosmetic procedures, weight loss and wellness, orthopaedics and diagnostics. We work with single clinics as well as multi-branch chains.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most clinics go live within [X] days. A dedicated onboarding team verifies your clinic, trains your staff, assigns lenders and gets you live. You don't need to install software or buy hardware.",
  },
  {
    question: "What documents do I need to sign up?",
    answer:
      "Usually your business PAN, GST certificate, clinic registration and bank account details for payouts. [Confirm with the onboarding team.]",
  },
  {
    question: "Is there a setup fee or monthly charge?",
    answer:
      '[Confirm, e.g. "There\'s no setup or monthly fee. You pay only when a patient uses CarePay."]',
  },
  {
    question: "When do I get paid?",
    answer:
      "The full treatment amount reaches your bank account within 24–48 hours of the loan being approved.",
  },
  {
    question: "How do I keep track of payouts?",
    answer:
      "Every payout is automatically matched to the patient and procedure. You can view and download settlement reports from your dashboard [confirm], so there are no spreadsheets to maintain.",
  },
  {
    question: "Can I use CarePay with my existing billing or POS?",
    answer:
      "Yes. Patients can pay by QR, a Paylink sent over WhatsApp or SMS, or through your existing POS. Larger chains and platforms can integrate through our APIs.",
  },
  {
    question: "Who gives the loans?",
    answer:
      "RBI-regulated banks and NBFCs, including HDFC Bank, ICICI Bank and [other partners]. Patients see the lender's name, the full cost and the repayment schedule before they agree. [Link: Our lending partners]",
  },
  {
    question: "Is patient data safe?",
    answer:
      "Data is encrypted in transit and at rest, and we collect only what the loan needs, with the patient's explicit consent. Our SOC 2 and ISO 27001 audits are in progress.",
  },
  {
    question: "Who do my patients contact if they have a complaint?",
    answer:
      "Patients can reach our support team at [contact] or use our Grievance Redressal process. [Link: Grievance redressal]",
  },
];

function Faq() {
  const [open, setOpen] = useState(0);

  function toggle(index) {
    setOpen((current) => (current === index ? null : index));
  }

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((item, index) => {
          const expanded = open === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-button-${index}`;
          return (
            <div className="faq-item" key={item.question}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => toggle(index)}
                >
                  {item.question}
                  <svg width="24" height="24" viewBox="0 0 14 14" aria-hidden="true">
                    <path
                      d="M4 6L6.85714 8.85714L9.71429 6"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </h3>
              <div
                id={panelId}
                className="faq-panel"
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!expanded}
                data-open={expanded}
              >
                <div>
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const fields = [
  { name: "name", label: "Fullname", autoComplete: "name" },
  { name: "mobile", label: "Mobile number", autoComplete: "tel", inputMode: "numeric" },
  { name: "email", label: "Email address", autoComplete: "email", type: "email" },
  { name: "company", label: "Company name", autoComplete: "organization" },
];

function Demo() {
  const [values, setValues] = useState({ name: "", mobile: "", email: "", company: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    if (!/^\d{10}$/.test(values.mobile.trim())) next.mobile = "Enter a 10-digit mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!values.company.trim()) next.company = "Enter your clinic or company name.";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  return (
    <section className="demo" id="demo" aria-labelledby="demo-title">
      <img className="demo-glow" src={asset("/assets/blob-purple.svg")} width="1075" height="1108" alt="" />
      <h2 id="demo-title">See how many more patients you could say yes to the treatments</h2>
      <div className="demo-form">
        <h3>Book a demo today!</h3>
        {done ? (
          <p className="success" role="status">
            Thanks {values.name.trim().split(" ")[0]}. We&apos;ll reach out at {values.email.trim()}{" "}
            to schedule your demo.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            {fields.map((field) => (
              <label key={field.name}>
                <span className="sr-only">{field.label}</span>
                <input
                  name={field.name}
                  type={field.type || "text"}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  placeholder={field.label}
                  value={values[field.name]}
                  onChange={update}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                />
                {errors[field.name] && (
                  <span id={`${field.name}-error`} className="field-error">
                    {errors[field.name]}
                  </span>
                )}
              </label>
            ))}
            <button className="btn btn-primary" type="submit">
              Book a demo
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

const companyLinks = [
  { href: "#about", label: "About" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

const legalLinks = [
  { href: "#terms", label: "Terms and Conditions" },
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#security", label: "Security" },
  { href: "#compliance", label: "Compliance" },
  { href: "#fraud-alert", label: "Public Note & Fraud Alert", alert: true },
  { href: "#grievance", label: "Grievance Redressal Mechanism" },
  { href: "#consent", label: "Consent Withdrawal Process" },
  { href: "#partners", label: "Our Lending Partners" },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div className="footer-brand">
            <a href="#top">
              <img src={asset("/assets/logo.png")} width="119" height="29" alt="CarePay" />
            </a>
            <hr />
            <div className="footer-badges">
              <img src={asset("/assets/iso.png")} width="72" height="72" alt="ISO 27001 certified" />
              <img src={asset("/assets/soc%20.png")} width="72" height="72" alt="AICPA SOC" />
              <img src={asset("/assets/PCI.png")} width="90" height="72" alt="PCI DSS compliant" />
            </div>
            <p>Enterprise-grade security and regulatory compliance you can trust</p>
          </div>
          <div className="footer-links">
          <div>
            <h2>Company</h2>
            <ul>
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
            <div className="footer-address">
              <h3>Address – Corporate Office</h3>
              <p>5th Floor, DLF Two Horizon Centre, Golf Course Road Gurugram, Haryana, 122002, INDIA</p>
            </div>
          </div>
          <div>
            <h2>Legal</h2>
            <ul>
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.label}
                    {link.alert && (
                      <svg className="footer-alert" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M8.9 1.7a1.05 1.05 0 0 0-1.8 0L1.2 12.4A1.05 1.05 0 0 0 2.1 14h11.8a1.05 1.05 0 0 0 .9-1.6L8.9 1.7Z" />
                        <path fill="#1a1a1f" d="M7.25 6.1h1.5l-.2 4H7.45l-.2-4Zm.75 6.15a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </div>
        <p className="footer-bar">
          © 2025 CarePay. All rights reserved. CarePay is owned and operated by Carecoin Technologies Private Limited. Carecoin Technologies Private Limited is responsible for the CarePay platform and related services. Financing is offered by regulated lending partners. CarePay is not a lender.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <nav className="audience" aria-label="Audiences">
        <div className="audience-inner">
          <a href="#top" aria-current="page">
            For Clinics
          </a>
          <a href="#lenders">For Lenders</a>
        </div>
      </nav>
      <div className="sheet">
        <div className="page" id="top">
          <Header />
          <main>
            <Hero />
            <Clinics />
            <Why />
            <Scale />
            <How />
            <Setup />
            <Testimonials />
            <Lenders />
            <HopeGuard />
            <Faq />
            <Demo />
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
}
