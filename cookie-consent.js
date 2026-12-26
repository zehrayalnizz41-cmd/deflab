(() => {
  const GA_ID = 'G-4R21CYDZDD';
  const KEY = 'deflab_cookie_consent_v1';
  let loaded = false;

  function preference() {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  }

  function startAnalytics() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: location.hostname
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  const style = document.createElement('style');
  style.textContent = `
    #def-cookie {
      position: fixed;
      bottom: 20px;
      left: 20px;
      right: 20px;
      max-width: 760px;
      margin: auto;
      background: #101c2e;
      color: #fff;
      border: 1px solid #64748b;
      border-radius: 14px;
      padding: 22px;
      box-shadow: 0 8px 35px #0005;
      z-index: 99999;
      font-family: Arial,sans-serif;
      box-sizing: border-box;
    }
    #def-cookie h3 {
      color: #fff;
      margin: 0 0 12px;
    }
    #def-cookie p {
      color: #e2e8f0;
      font-size: 14px;
      line-height: 1.6;
    }
    #def-cookie button {
      background: #e2e8f0;
      color: #101c2e;
      border: 1px solid #94a3b8;
      border-radius: 7px;
      padding: 11px 18px;
      margin: 5px;
      cursor: pointer;
      font-weight: 600;
    }
    #def-cookie a {
      color: #93c5fd;
    }
    #def-cookie[hidden] {
      display: none !important;
    }
    #def-cookie-settings {
      cursor: pointer;
      margin: 12px;
    }
    @media(max-width:600px) {
      #def-cookie {
        bottom: 10px;
        left: 10px;
        right: 10px;
        padding: 16px;
      }
    }
  `;
  document.head.appendChild(style);

  const banner = document.createElement('section');
  banner.id = 'def-cookie';
  banner.setAttribute('aria-label', 'Cookie preferences');
  banner.innerHTML = `
    <h3 id="dc-title"></h3>
    <p id="dc-text"></p>
    <a id="dc-policy" href="privacy.html"></a>
    <div style="margin-top:12px">
      <button id="dc-accept"></button>
      <button id="dc-reject"></button>
    </div>
  `;
  document.body.appendChild(banner);

  const settings = document.createElement('button');
  settings.id = 'def-cookie-settings';
  settings.type = 'button';
  (document.querySelector('footer') || document.body)
    .appendChild(settings);

  function translate() {
    const en = document.documentElement.lang === 'en';
    document.getElementById('dc-title').textContent =
      en ? 'Cookie preferences' : 'Çerez tercihleri';
    document.getElementById('dc-text').textContent =
      en
      ? 'DEFLAB stores your cookie preference locally. With your permission, Google Analytics measures website usage. You can reject analytics and continue using the website.'
      : 'DEFLAB çerez tercihinizi cihazınızda saklar. İzin vermeniz hâlinde Google Analytics site kullanımını ölçer. Analitik çerezleri reddederek siteyi kullanmaya devam edebilirsiniz.';
    document.getElementById('dc-policy').textContent =
      en ? 'Privacy and cookie policy' : 'Gizlilik ve çerez politikası';
    document.getElementById('dc-accept').textContent =
      en ? 'Accept analytics' : 'Analitik çerezleri kabul et';
    document.getElementById('dc-reject').textContent =
      en ? 'Reject analytics' : 'Analitik çerezleri reddet';
    settings.textContent =
      en ? 'Cookie settings' : 'Çerez ayarları';
  }

  function save(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    banner.hidden = true;

    if (value === 'accepted') {
      startAnalytics();
    } else {
      window['ga-disable-' + GA_ID] = true;
      document.cookie.split(';').forEach(c => {
        const name = c.split('=')[0].trim();
        if (/^_ga($|_)/.test(name)) {
          ['', location.hostname, '.deflab.com.tr'].forEach(d => {
            document.cookie = name +
              '=; Max-Age=0; path=/' +
              (d ? '; domain=' + d : '');
          });
        }
      });
      if (loaded) location.reload();
    }
  }

  document.getElementById('dc-accept').onclick =
    () => save('accepted');
  document.getElementById('dc-reject').onclick =
    () => save('rejected');

  settings.onclick = () => {
    translate();
    banner.hidden = false;
  };

  new MutationObserver(translate).observe(
    document.documentElement,
    {attributes:true, attributeFilter:['lang']}
  );

  translate();
  const saved = preference();
  banner.hidden = saved === 'accepted' || saved === 'rejected';
  if (saved === 'accepted') startAnalytics();
})();
