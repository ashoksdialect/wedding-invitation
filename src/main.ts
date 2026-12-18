import './styles.css';
import { INVITATION } from './config/invitation';
import { initTempleScene } from './three/templeScene';

function setText(id: string, value: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function hydrateInvitationContent() {
  setText('invocation-sanskrit', INVITATION.invocationSanskrit);
  setText('invocation-sub', INVITATION.invocationSub);
  setText('hero-title', INVITATION.heroTitle);
  setText('hero-prompt', INVITATION.heroPrompt);

  // Welcoming family
  setText('family-eyebrow', INVITATION.welcomingFamily.eyebrow);
  setText('family-heading', INVITATION.welcomingFamily.heading);
  setText('family-hosts', INVITATION.welcomingFamily.hosts);
  setText('family-message', INVITATION.welcomingFamily.message);

  // Couple
  setText('couple-eyebrow', INVITATION.couple.eyebrow);
  setText('bride-name', INVITATION.couple.brideName);
  setText('bride-parents', INVITATION.couple.brideParents);
  setText('groom-name', INVITATION.couple.groomName);
  setText('groom-parents', INVITATION.couple.groomParents);
  setText('couple-verse', INVITATION.couple.blessingVerse);

  // Date & Time
  setText('dt-eyebrow', INVITATION.dateTime.eyebrow);
  setText('dt-heading', INVITATION.dateTime.heading);
  setText('dt-date', INVITATION.dateTime.primaryDate);
  setText('dt-tithi', INVITATION.dateTime.hinduTithi);
  setText('dt-muhurat', INVITATION.dateTime.muhuratTime);

  const eventsList = document.getElementById('dt-events');
  if (eventsList) {
    eventsList.innerHTML = '';
    for (const ev of INVITATION.dateTime.events) {
      const li = document.createElement('li');
      const nameSpan = document.createElement('span');
      nameSpan.className = 'ev-name';
      nameSpan.textContent = ev.name;

      const whenSpan = document.createElement('span');
      whenSpan.className = 'ev-when';
      whenSpan.textContent = `${ev.day} • ${ev.time}`;

      li.append(nameSpan, whenSpan);
      eventsList.appendChild(li);
    }
  }

  // Venue
  setText('venue-eyebrow', INVITATION.venue.eyebrow);
  setText('venue-name', INVITATION.venue.name);
  setText('venue-hall', INVITATION.venue.hall);
  setText('venue-note', INVITATION.venue.hospitalityNote);

  const venueAddr = document.getElementById('venue-address');
  if (venueAddr) {
    venueAddr.innerHTML = '';
    for (const line of INVITATION.venue.addressLines) {
      const p = document.createElement('p');
      p.textContent = line;
      venueAddr.appendChild(p);
    }
  }

  // Special Thanks
  setText('thanks-eyebrow', INVITATION.specialThanks.eyebrow);
  setText('thanks-heading', INVITATION.specialThanks.heading);
  setText('thanks-message', INVITATION.specialThanks.message);
  setText('thanks-signed', INVITATION.specialThanks.signedBy);

  // Directions & Google Maps button
  setText('map-eyebrow', INVITATION.directions.eyebrow);
  setText('map-heading', INVITATION.directions.heading);
  setText('map-hint', INVITATION.directions.landmarkHint);
  setText('map-btn-label', INVITATION.directions.buttonLabel);
  setText('copy-btn-label', INVITATION.directions.copyLabel);

  const mapsLink = document.getElementById('google-maps-link') as HTMLAnchorElement | null;
  if (mapsLink) {
    mapsLink.href = INVITATION.directions.googleMapsUrl;
  }

  const copyBtn = document.getElementById('copy-address-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(INVITATION.directions.addressText);
        setText('copy-btn-label', INVITATION.directions.copiedLabel);
        window.setTimeout(() => {
          setText('copy-btn-label', INVITATION.directions.copyLabel);
        }, 2200);
      } catch {
        // Fallback selection copy if clipboard API unavailable
        const ta = document.createElement('textarea');
        ta.value = INVITATION.directions.addressText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setText('copy-btn-label', INVITATION.directions.copiedLabel);
        window.setTimeout(() => {
          setText('copy-btn-label', INVITATION.directions.copyLabel);
        }, 2200);
      }
    });
  }
}

function setupScrollChoreography(onProgress: (p: number) => void) {
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('.chapter'));
  const dots = Array.from(document.querySelectorAll<HTMLButtonElement>('.rail-dot'));

  // Apply clean per-chapter stagger delay regardless of decorative sibling nodes
  for (const ch of chapters) {
    const items = ch.querySelectorAll<HTMLElement>('.reveal-item');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.14}s`;
    });
  }

  // Hero is immediately visible
  if (chapters[0]) chapters[0].classList.add('is-visible');

  const updateScroll = () => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const progress = window.scrollY / maxScroll;
    onProgress(progress);
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });
  updateScroll();

  // Reveal each chapter slowly as it enters viewport
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.add('is-visible');

          const idx = Number(el.dataset.chapter ?? '0');
          dots.forEach((d, i) => d.classList.toggle('active', i === idx));
        }
      }
    },
    { threshold: 0.35 }
  );

  for (const ch of chapters) observer.observe(ch);

  // Tap chapter rail dots to jump smoothly
  for (const dot of dots) {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.target ?? '0');
      chapters[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

hydrateInvitationContent();

const canvas = document.getElementById('temple-canvas') as HTMLCanvasElement | null;
if (canvas) {
  const controller = initTempleScene(canvas);
  setupScrollChoreography((progress) => controller.setScrollProgress(progress));
}
