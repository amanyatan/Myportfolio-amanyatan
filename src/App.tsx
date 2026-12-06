/**
 * Aman Yatan - Portfolio Main Application
 * 
 * Architecture & Design Concept:
 * 1. Smooth Scrolling: Integrated with @studio-freight/lenis to provide a fluid, premium scroll feel.
 * 2. Sticky Panel Stacking: Screen sections (panels) are styled as sticky overlays that stack on top of each other.
 * 3. Dynamic Scroll Transitions: Custom JavaScript inside the Lenis scroll callback animates elements (scale, opacity, blur) 
 *    as they enter and exit the viewport.
 * 4. WebGL/Shader Background: Interactive WebGL shader background rendered on the Hero panel.
 * 5. Neo-Brutalism & Modern UI: Bold borders, distinct shadows, and premium interactive elements.
 */

import { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import { useScrollReveal } from './hooks/useScrollReveal';
import { WorkExperience } from './components/WorkExperience';
import { Wins } from './components/Wins';
import { AboutSlider } from './components/AboutSlider';
import { TypeGarden } from './components/TypeGarden';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { GetInTouch } from './components/GetInTouch';
import { LifeMenu } from './components/LifeMenu';

function App() {
  // Hook to handle scroll reveal animations (adding .active class to .reveal elements)
  useScrollReveal();

  const [menuOpen, setMenuOpen] = useState(false);

  // scroll positions before each nav jump, so the nav-bar back button can return
  const backStack = useRef<number[]>([]);
  const [canBack, setCanBack] = useState(false);
  const goBack = () => {
    const y = backStack.current.pop();
    setCanBack(backStack.current.length > 0);
    if (y != null) window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const navigateTo = (selector: string) => {
    backStack.current.push(window.scrollY); setCanBack(true);
    setMenuOpen(false);
    setTimeout(() => {
      if (selector === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
      else { document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' }); }
    }, 200);
  };

  useEffect(() => {
    // Disable body scroll when mobile menu is open
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  useEffect(() => {
    // Skip Lenis on touch devices – native scroll is already smooth
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    // 1. Initialize Lenis for premium smooth scrolling
    const lenis = new Lenis({
      duration: isMobile ? 1 : 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: !isMobile,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // RequestAnimationFrame loop for Lenis smooth scrolling
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    /**
     * setPanelBounds:
     * Calculates and adjusts the top position of sticky panels.
     * If a panel is taller than the viewport (e.g. on smaller screens or content-heavy pages),
     * it adjusts the top position so the user can scroll to the bottom of the panel before it sticks.
     */
    const setPanelBounds = () => {
      const vh = window.innerHeight;
      const panels = document.querySelectorAll('.stack-panel');
      panels.forEach((panel) => {
        const htmlPanel = panel as HTMLElement;
        const height = htmlPanel.offsetHeight;
        if (height > vh) {
          htmlPanel.style.top = `-${height - vh}px`;
        } else {
          htmlPanel.style.top = '0px';
        }
      });
    };

    // Initialize bounds and listen to window resize
    setTimeout(setPanelBounds, 100);
    window.addEventListener('resize', setPanelBounds);

    /**
     * onScroll:
     * Dynamic scroll transition handler.
     * Evaluates the current scroll offset relative to each panel's top/bottom bounds
     * and applies a smooth transition (scale, opacity, blur) to content elements.
     */
    const onScroll = ({ scroll }: { scroll: number }) => {
      const vh = window.innerHeight;
      const panels = document.querySelectorAll('.stack-panel');

      panels.forEach((panel) => {
        const htmlPanel = panel as HTMLElement;
        // Select direct content containers inside the sticky panels to apply transition effects
        const contentElements = htmlPanel.querySelectorAll('.container, .hero-content, nav, canvas, section:not(.stack-panel)');

        const offsetTop = htmlPanel.offsetTop;
        const offsetHeight = htmlPanel.offsetHeight;

        // Transition ranges
        const enterStart = offsetTop - vh;
        const enterEnd = offsetTop;
        const exitStart = offsetTop + offsetHeight - vh;
        const exitEnd = offsetTop + offsetHeight;

        const isMobile = window.innerWidth <= 768;
        const blurValue = (px: number) => (isMobile ? 'none' : `blur(${px}px)`);

        contentElements.forEach((el) => {
          const contentEl = el as HTMLElement;
          contentEl.style.willChange = 'transform, opacity, filter';

          if (scroll > enterStart && scroll <= enterEnd) {
            // A. ENTERING STATE: Panel is rising up from below the viewport
            const progress = (scroll - enterStart) / (enterEnd - enterStart);
            const scale = 0.9 + (progress * 0.1);
            const opacity = Math.min(1, progress * 1.5);

            contentEl.style.transform = `scale(${scale})`;
            contentEl.style.opacity = `${opacity}`;
            contentEl.style.filter = blurValue((1 - progress) * 15);
          }
          else if (scroll > exitStart && scroll <= exitEnd) {
            // B. EXITING STATE: Panel is being covered/overlapped by the next incoming panel
            const progress = (scroll - exitStart) / (exitEnd - exitStart);
            const scale = 1 + (progress * 0.05);
            const opacity = Math.max(0, 1 - (progress * 1.2));

            contentEl.style.transform = `scale(${scale})`;
            contentEl.style.opacity = `${opacity}`;
            contentEl.style.filter = blurValue(progress * 15);
          }
          else if (scroll > enterEnd && scroll <= exitStart) {
            // C. ACTIVE/FOCUS STATE: Panel is fully visible in viewport
            contentEl.style.transform = `scale(1)`;
            contentEl.style.opacity = `1`;
            contentEl.style.filter = blurValue(0);
          }
          else {
            // D. OFF-SCREEN STATE: Panel is out of view (hidden)
            contentEl.style.transform = `scale(0.9)`;
            contentEl.style.opacity = '0';
            contentEl.style.filter = blurValue(15);
          }
        });
      });
    };

    lenis.on('scroll', onScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('resize', setPanelBounds);
    };
  }, []);

  return (
    <>
      <div className="noise" />

      {/* ── Mobile Full-Screen Menu Overlay ── */}
      <div className={`nav-mobile-menu${menuOpen ? ' open' : ''}`}>
        {/* back: return to where you were before the last menu jump, or just close the menu */}
        <button className="menu-back" onClick={() => { setMenuOpen(false); if (canBack) goBack(); }}>‹ Back</button>
        <button onClick={() => navigateTo('top')}>HOME</button>
        <button onClick={() => navigateTo('#about')}>WHOAMI</button>
        <button onClick={() => navigateTo('#techstack')}>TECHSTACK</button>
        <button onClick={() => navigateTo('#wins')}>WINS</button>
        <button onClick={() => navigateTo('#projects')}>PROJECTS</button>
        <button onClick={() => navigateTo('#contact')}>TALK</button>
        <LifeMenu inline onPick={() => navigateTo('top')} />
      </div>

      <div className="stack-container">
        {/* 1. Hero Sticky Panel */}
        <div className="stack-panel hero">
          <TypeGarden />

          {/* Navigation */}
          <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: 'clamp(16px, 4vw, 40px) 0',
            position: 'absolute',
            top: 0,
            left: '6%',
            right: '6%',
            zIndex: 160,
            textTransform: 'uppercase',
            fontSize: '14px',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text-primary)', fontSize: 'clamp(13px, 2vw, 16px)' }}>
                AMAN©
              </div>
            </div>

            {/* Desktop nav links */}
            <div className="nav-desktop-links" style={{ display: 'flex', gap: 'var(--spacing-40)', fontWeight: 500 }}>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit', color: 'var(--text-primary)' }}>HOME?</button>
              <button onClick={() => navigateTo('#about')} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}>WHOAMI?</button>
              <button onClick={() => navigateTo('#techstack')} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}>TECHSTACK?</button>
              <button onClick={() => navigateTo('#wins')} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}>WINS?</button>
              <button onClick={() => navigateTo('#projects')} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}>PROJECTS?</button>
              <button onClick={() => navigateTo('#contact')} className="link-underline" style={{ background: 'none', border: 'none', fontSize: 'inherit', fontFamily: 'Inter', textTransform: 'inherit' }}>TALK?</button>
              <LifeMenu />
            </div>

            {/* See Aman's Life dropdown + hamburger (mobile only) */}
            {/* Hamburger (mobile only) */}
            <button
              className={`nav-hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </nav>

                  </div>

        {/* 3. About Sticky Panel — clean solid background, no animation */}
        <div id="about" className="stack-panel about" style={{ backgroundColor: 'var(--bg-primary)' }}>
          <div className="container" style={{ paddingTop: 'clamp(56px, 9vh, 88px)', paddingBottom: 'clamp(24px, 5vh, 64px)' }}>
            {/* About: text left, image right — stacks vertically on mobile */}
              <div className="about-grid">
              <div style={{ gridColumn: 'span 6' }}>
                <div className="reveal">
                  <h2 style={{
                    fontSize: 'var(--sec-title)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.04em',
                    margin: '0 0 clamp(14px, 3vh, 32px) 0',
                    lineHeight: 0.9,
                    color: 'var(--text-primary)',
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 900
                  }}>About</h2>
                </div>
                <div className="about-copy">
                  <div className="reveal stagger-1">
                    <div className="about-iam">I&rsquo;m</div>
                    <p>Full Stack Developer, UI/UX Designer, Web Designer &amp; AI Automation Engineer.</p>
                  </div>
                  <p className="reveal stagger-2">Worked with 6+ companies across diverse startups, firms &amp; LLPs.</p>
                  <p className="reveal stagger-3">I create AI automations that take repetitive work off people&rsquo;s plates, build full-stack web applications end to end, and design web experiences, with multiple projects shipped along the way.</p>
                </div>
              </div>

              <div style={{ gridColumn: 'span 1' }}></div>

              <div style={{ gridColumn: 'span 5' }}>
                <div className="reveal slide-right"><AboutSlider /></div>
              </div>
            </div>
          </div>
        </div>


        {/* 3.5 My Techstack Sticky Panel */}
        <TechStackSection />

        {/* 4. Work Experience Sticky Panel */}
        <WorkExperience />

        {/* Wins & Achievements */}
        <Wins />

        {/* 4. Projects Sticky Panel */}
        <ProjectsSection />

        {/* 5. Contact / Footer Sticky Panel */}
        <div id="contact" className="stack-panel stunning" style={{ backgroundColor: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-40)' }}>
            <div className="contact-garden" aria-label="Get in touch">
              <TypeGarden text="GET IN TOUCH" hero={false} />
            </div>
            
            <div className="reveal active" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
              <GetInTouch />
            </div>

            <div className="reveal active" style={{ marginTop: 'var(--spacing-16)', color: 'var(--text-secondary)', fontSize: '14px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              © {new Date().getFullYear()} AMAN YATAN. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>

      </div>    {/* closes .stack-container */}
    </>
  );
}

export default App;
