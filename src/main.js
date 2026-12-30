import './style.css';
import profileImg from './components/profile.png';
import instituteImg from './assets/images/institute-website.png';
import medicineImg from './assets/images/medicine-dispenser.png';

const assets = { profile: profileImg, institute: instituteImg, medicine: medicineImg };
document.querySelectorAll('[data-asset]').forEach((el) => { el.src = assets[el.dataset.asset]; });

(function () {
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var finePointer = window.matchMedia('(pointer: fine)').matches;

        // Seamless marquee loop
        var track = document.getElementById('marquee-track');
        if (track) track.innerHTML += track.innerHTML;

        // Live India time
        function tick() {
          try {
            var t = new Date().toLocaleTimeString('en-IN', {
              timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true
            }).toUpperCase();
            var c = document.getElementById('clock');
            if (c) c.textContent = t;
            var f = document.getElementById('foot-clock');
            if (f) f.textContent = 'India — ' + t + ' IST';
          } catch (e) { /* clock is decorative */ }
        }
        tick();
        setInterval(tick, 30000);

        // Rotating tagline word
        var rot = document.getElementById('rotator');
        if (rot && !reduced) {
          var words = ['interfaces.', 'websites.', 'systems.', 'experiences.'];
          var i = 0;
          setInterval(function () {
            rot.classList.add('swap');
            setTimeout(function () {
              i = (i + 1) % words.length;
              rot.textContent = words[i];
              rot.classList.remove('swap');
            }, 360);
          }, 2800);
        }

        // Scroll reveal with gentle stagger among siblings
        var revealEls = document.querySelectorAll('.reveal');
        revealEls.forEach(function (el) {
          var sibs = Array.prototype.filter.call(el.parentNode.children, function (n) {
            return n.classList && n.classList.contains('reveal');
          });
          var idx = sibs.indexOf(el);
          if (idx > 0) el.style.setProperty('--d', Math.min(idx * 0.12, 0.36) + 's');
        });
        if ('IntersectionObserver' in window && !reduced) {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
            });
          }, { threshold: 0.12 });
          revealEls.forEach(function (el) { io.observe(el); });
          setTimeout(function () {
            revealEls.forEach(function (el) { el.classList.add('in'); });
          }, 4000);
        } else {
          revealEls.forEach(function (el) { el.classList.add('in'); });
        }

        // Active nav highlighting
        var navLinks = {};
        document.querySelectorAll('nav.links a').forEach(function (a) {
          navLinks[a.getAttribute('href').slice(1)] = a;
        });
        if ('IntersectionObserver' in window) {
          var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
              if (e.isIntersecting && navLinks[e.target.id]) {
                Object.values(navLinks).forEach(function (a) { a.classList.remove('active'); });
                navLinks[e.target.id].classList.add('active');
              }
            });
          }, { rootMargin: '-40% 0px -55% 0px' });
          ['about', 'work', 'journey', 'contact'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) spy.observe(el);
          });
        }

        // Scroll progress bar
        var progress = document.getElementById('progress');
        function onScroll() {
          var max = document.documentElement.scrollHeight - window.innerHeight;
          var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
          if (progress) progress.style.width = pct + '%';
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        if (finePointer && !reduced) {
          // Cursor glow with eased follow
          var glow = document.getElementById('cursor-glow');
          var gx = -600, gy = -600, tx = -600, ty = -600;
          window.addEventListener('mousemove', function (e) {
            tx = e.clientX; ty = e.clientY;
            if (glow) glow.style.opacity = '1';
          }, { passive: true });
          (function follow() {
            gx += (tx - gx) * 0.08;
            gy += (ty - gy) * 0.08;
            if (glow) glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
            requestAnimationFrame(follow);
          })();

          // Spotlight tracking on cards / project visuals
          document.querySelectorAll('.spotlight').forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
              var r = el.getBoundingClientRect();
              el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
              el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
            });
          });

          // 3D tilt on project visuals
          document.querySelectorAll('.tilt').forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
              var r = el.getBoundingClientRect();
              var px = (e.clientX - r.left) / r.width - 0.5;
              var py = (e.clientY - r.top) / r.height - 0.5;
              el.style.transition = 'transform .12s ease-out';
              el.style.transform = 'perspective(1100px) rotateY(' + (px * 9) + 'deg) rotateX(' + (-py * 9) + 'deg) translateY(-4px)';
            });
            el.addEventListener('mouseleave', function () {
              el.style.transition = 'transform .7s cubic-bezier(.22,.75,.25,1)';
              el.style.transform = '';
            });
          });

          // Magnetic buttons
          document.querySelectorAll('.magnetic').forEach(function (el) {
            el.addEventListener('mousemove', function (e) {
              var r = el.getBoundingClientRect();
              var dx = e.clientX - (r.left + r.width / 2);
              var dy = e.clientY - (r.top + r.height / 2);
              el.style.transition = 'transform .15s ease-out';
              el.style.transform = 'translate(' + dx * 0.22 + 'px,' + dy * 0.32 + 'px)';
            });
            el.addEventListener('mouseleave', function () {
              el.style.transition = 'transform .55s cubic-bezier(.22,.75,.25,1)';
              el.style.transform = '';
            });
          });
        }

        // Copy email
        var copyBtn = document.getElementById('copy-email');
        var note = document.getElementById('copy-note');
        if (copyBtn) {
          copyBtn.addEventListener('click', function () {
            var email = 'vm603662@gmail.com';
            function done() { note.textContent = 'Copied — ' + email; }
            function fail() { note.textContent = email; }
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(email).then(done, fail);
            } else {
              fail();
            }
          });
        }
      })();
