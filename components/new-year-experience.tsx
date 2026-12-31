'use client'

import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, CalendarDays, Heart, Sparkles, Star } from 'lucide-react'
import { useEffect, useState } from 'react'

const memories = [
  {
    src: "/1.jpeg",
    alt: "Memory 1",
    caption: "Our kind of magic",
    date: "A night to remember",
  },
  {
    src: "/2.jpeg",
    alt: "Memory 2",
    caption: "The happiest little moments",
    date: "One of our best days",
  },
  {
    src: "/3.jpeg",
    alt: "Memory 3",
    caption: "Always, side by side",
    date: "Just us",
  },
  {
    src: "/4.jpeg",
    alt: "Memory 4",
    caption: "A little more laughter",
    date: "A favorite afternoon",
  },
  {
    src: "/5.jpeg",
    alt: "Memory 5",
    caption: "You make life bloom",
    date: "A sweet surprise",
  },
  {
    src: "/6.jpeg",
    alt: "Memory 6",
    caption: "For my favorite person",
    date: "A day in the sunshine",
  },
  {
    src: "/7.jpeg",
    alt: "Memory 7",
    caption: "Forever memories",
    date: "A special moment",
  },
  {
    src: "/8.jpeg",
    alt: "Memory 8",
    caption: "Just the beginning",
    date: "Together always",
  },
  {
    src: "/9.jpeg",
    alt: "Memory 9",
    caption: "My favorite story",
    date: "Our beautiful journey",
  },
];

const letter = [
  "Happy New Year, my love! ❤️",
  "I don't know what this new year has planned for us, but I know one thing: I want you to be a part of every beautiful moment.",
  'Thank you for making my ordinary days special and my life happier just by being in it.',
  'May this year bring you endless happiness, success, laughter and everything your heart wishes for.',
  'No matter how many years pass, I hope we keep making beautiful memories together.',
  "Here's to another year of us. I love you! ❤️",
]

function useCountdown() {
  const target = new Date('2027-01-01T00:00:00').getTime()
  const [remaining, setRemaining] = useState(target - Date.now())
  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(target - Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [target])
  const total = Math.max(0, Math.floor(remaining / 1000))
  return { days: Math.floor(total / 86400), hours: Math.floor((total % 86400) / 3600), minutes: Math.floor((total % 3600) / 60), seconds: total % 60, passed: remaining <= 0 }
}

function PhotoCarousel() {
  const [paused, setPaused] = useState(false)
  return (
    <div className={`carousel-scene${paused ? ' is-paused' : ''}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onTouchStart={() => setPaused(true)} onTouchEnd={() => setPaused(false)} aria-label="A rotating gallery of memories">
      <div className="carousel-ring">
        {memories.map((photo, index) => (
          <article className="carousel-card" key={photo.src} style={{ '--card-index': index } as React.CSSProperties}>
            <img src={photo.src} alt={photo.alt} />
            <span className="card-heart" aria-hidden="true">♥</span>
          </article>
        ))}
      </div>
      <div className="carousel-center" aria-hidden="true"><Heart fill="currentColor" /></div>
      <span className="gallery-hint">A year of us, in little moments <span>✦</span></span>
    </div>
  )
}

function Countdown() {
  const time = useCountdown()
  const values = [['Days', time.days], ['Hours', time.hours], ['Minutes', time.minutes], ['Seconds', time.seconds]] as const
  return (
    <section className="celebration" id="surprise">
      <div className="firework firework-one" aria-hidden="true" /><div className="firework firework-two" aria-hidden="true" /><div className="firework firework-three" aria-hidden="true" />
      <div className="gold-dust" aria-hidden="true">✦　·　✧　·　✦　·　✧　·　✦　·　✧　·　✦</div>
      <motion.div className="celebration-content" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <span className="eyebrow eyebrow-light"><Sparkles size={14} /> OUR NEXT CHAPTER</span>
        <h2>Happy New Year<br /><em>2027</em> <span>❤️</span></h2>
        <p className="celebration-intro">{time.passed ? 'The year is here. Let’s make it ours.' : 'Counting down to another year of us.'}</p>
        <div className="countdown" aria-label="Countdown to New Year 2027">
          {values.map(([label, value]) => <div className="countdown-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}
        </div>
        <p className="wish">May every midnight bring us closer to a thousand more beautiful mornings.</p>
        <div className="celebration-stars" aria-hidden="true"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div>
      </motion.div>
    </section>
  )
}

export default function NewYearExperience() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="sky-glow" aria-hidden="true" />
        <div className="float-heart heart-one" aria-hidden="true">♡</div><div className="float-heart heart-two" aria-hidden="true">♥</div><div className="float-heart heart-three" aria-hidden="true">✧</div>
        <header className="topbar"><a href="#home" className="brand-mark" aria-label="A little note for you"><Heart size={16} fill="currentColor" /></a><span className="topbar-note">A little note for you <span>·</span> 2027</span><a href="#letter" className="topbar-link">Open your letter <ArrowUpRight size={14} /></a></header>
        <div className="hero-copy">
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}><Sparkles size={14} /> A NEW YEAR, JUST FOR YOU</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>A New Year,<br /><span>A Thousand More</span><br />Memories With You <i>♥</i></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>Every year feels more beautiful because you&apos;re a part of my life. Here&apos;s to more smiles, more adventures, more love and countless beautiful moments together.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}><a className="button button-glass" href="#memories">Our Memories <Heart size={15} /></a><a className="button button-pink" href="#surprise">A Little Surprise <ArrowUpRight size={16} /></a></motion.div>
        </div>
        <PhotoCarousel />
        <a href="#memories" className="scroll-cue"><span>SCROLL TO OUR STORY</span><ArrowDown size={14} /></a>
      </section>
      <div className="ticker" aria-label="A year of us"><div className="ticker-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>YOU MAKE EVERY YEAR BRIGHTER <i>✦</i> MY FAVORITE ADVENTURE <i>♡</i> HERE&apos;S TO US <i>✦</i></span>)}</div></div>
      <section className="memories-section" id="memories">
        <div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" /> THE LITTLE THINGS</span><h2>My Favourite Person,<br /><span>My Favourite Memories</span> <i>♥</i></h2><p>Some days become our favorite stories without us even noticing.</p></div>
        <div className="memory-grid">{memories.map((memory, index) => <motion.article className={`memory-card memory-card-${index + 1}`} key={memory.src} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}><div className="memory-image"><img src={memory.src} alt={memory.alt} loading="lazy" /><span className="memory-number">0{index + 1}</span><Heart className="memory-heart" size={19} fill="currentColor" /></div><div className="memory-caption"><div><h3>{memory.caption}</h3><p><CalendarDays size={12} /> {memory.date}</p></div><span className="caption-sparkle">✳</span></div></motion.article>)}</div>
        <p className="photo-note">Your photos go here, my love <span>—</span> swap in our favorite moments whenever you&apos;re ready.</p>
      </section>
      <Countdown />
      <section className="letter-section" id="letter">
        <div className="letter-side"><span className="eyebrow"><span className="eyebrow-dot" /> JUST BETWEEN US</span><h2>A Little Message<br /><em>For You...</em></h2><p>For the person who makes every ordinary day feel like a little celebration.</p><div className="letter-flower" aria-hidden="true">✿</div></div>
        <motion.article className="letter-paper" initial={{ opacity: 0, y: 28, rotate: 1 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}><span className="letter-date">JANUARY 01, 2027 <span>♡</span></span><div className="letter-copy">{letter.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div><div className="letter-signoff">Always yours <span>♡</span></div><div className="letter-seal"><Heart size={19} fill="currentColor" /></div></motion.article>
      </section>
      <footer className="footer"><div className="footer-heart"><Heart size={17} fill="currentColor" /></div><p>Made with endless love, just for you <span>❤️</span></p><strong>Happy New Year 2027 <span>✦</span></strong><small>MY FAVORITE CHAPTER IS THE ONE WITH YOU IN IT.</small></footer>
    </main>
  )
}
