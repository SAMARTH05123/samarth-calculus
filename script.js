const progress = document.getElementById('progress');
    const backTop = document.getElementById('backTop');
    const nav = document.getElementById('siteNav');
    const menuButton = document.getElementById('menuButton');
    const themeButton = document.getElementById('themeButton');
    const updateScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${available > 0 ? (window.scrollY / available) * 100 : 0}%`;
      backTop.classList.toggle('visible', window.scrollY > 500);
    };
    window.addEventListener('scroll', updateScroll, {passive:true});
    updateScroll();
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        menuButton.textContent = '☰';
      }
    });
    themeButton.addEventListener('click', () => {
      const dark = document.body.dataset.theme !== 'dark';
      document.body.dataset.theme = dark ? 'dark' : 'light';
      themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeButton.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    });
    backTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
    const tabs = [...document.querySelectorAll('.unit-tab')];
    tabs.forEach((tab, index) => tab.addEventListener('click', () => {
      tabs.forEach((item, itemIndex) => {
        const selected = itemIndex === index;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
      });
    }));
    document.querySelector('.unit-nav').addEventListener('keydown', event => {
      const current = tabs.indexOf(document.activeElement);
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        tabs[(current + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].focus();
        tabs[(current + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length].click();
      }
    });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), {threshold:.12});
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
