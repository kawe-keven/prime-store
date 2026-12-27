window.PrimeContentReady = fetch('/content/site.json', { cache: 'no-store' })
  .then(response => {
    if (!response.ok) throw new Error('Conteúdo indisponível');
    return response.json();
  })
  .then(site => {
    window.PrimeSite = site;
    const catalog = window.PrimeModels?.catalog;
    if (catalog) {
      catalog.getAll = () => site.products;
      catalog.getById = id => site.products.find(p => p.id === Number(id)) || null;
      catalog.getByCategory = category => category === 'Novidades' || category === 'Todos'
        ? site.products : site.products.filter(p => p.category === category);
    }
    document.title = document.title.replace('Prime Story', site.brand);
    document.querySelectorAll('.brand').forEach(el => {
      if (site.logo) {
        const image = document.createElement('img');
        image.src = site.logo;
        image.alt = site.brand;
        image.className = 'store-logo';
        el.replaceChildren(image);
      } else el.textContent = site.brand;
    });
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.querySelector('.eyebrow').textContent = site.hero.eyebrow;
      const heading = hero.querySelector('h1');
      const emphasis = document.createElement('i');
      emphasis.textContent = site.hero.emphasis;
      heading.replaceChildren(site.hero.title, document.createElement('br'), emphasis);
      hero.querySelector('.hero-text').textContent = site.hero.description;
      const image = hero.querySelector('img');
      image.removeAttribute('data-instagram-slot');
      image.src = site.hero.image;
      image.alt = site.hero.eyebrow;
    }
    const catalogTitle = document.querySelector('#catalogo .section-heading h2');
    if (catalogTitle) catalogTitle.textContent = site.catalogTitle;
    const links = document.querySelector('.department-links');
    if (links) {
      links.replaceChildren();
      for (const collection of site.collections) {
        const link = document.createElement('a');
        link.textContent = collection.name;
        link.href = '/index.html?colecao=' + encodeURIComponent(collection.id) + '#catalogo';
        links.append(link);
      }
      const all = document.createElement('a');
      all.href = '/index.html#catalogo';
      all.textContent = 'Toda a coleção';
      links.append(all);
    }
    const sectionHost = document.querySelector('#siteSections');
    if (sectionHost) {
      sectionHost.replaceChildren();
      for (const section of site.sections.filter(s => s.enabled)) {
        const card = document.createElement('a');
        card.className = 'site-section-card';
        card.href = '/index.html?colecao=' + encodeURIComponent(section.collectionId || '') + '#catalogo';
        const image = document.createElement('img');
        image.src = section.image;
        image.alt = section.title;
        image.loading = 'lazy';
        const copy = document.createElement('div');
        const title = document.createElement('h2');
        title.textContent = section.title;
        const description = document.createElement('p');
        description.textContent = section.description;
        copy.append(title, description);
        card.append(image, copy);
        sectionHost.append(card);
      }
    }
    const footerAbout = document.querySelector('.footer-brand p');
    if (footerAbout) footerAbout.textContent = site.footer.about;
    const footerCollections = document.querySelector('[data-footer-collections]');
    if (footerCollections) {
      footerCollections.replaceChildren();
      for (const collection of site.collections) {
        const link = document.createElement('a');
        link.textContent = collection.name;
        link.href = '/index.html?colecao=' + encodeURIComponent(collection.id) + '#catalogo';
        footerCollections.append(link);
      }
    }
    document.querySelectorAll('[data-policy]').forEach(section => {
      const policy = site.policies?.[section.dataset.policy];
      if (!policy) return;
      section.querySelector('h2').textContent = policy.title;
      section.querySelector('p').textContent = policy.text;
    });
    const contact = document.querySelector('[data-site-contact]');
    if (contact) contact.textContent = site.footer.contact;
    const about = document.querySelector('[data-site-about]');
    if (about) about.textContent = site.footer.about;
    const aboutTitle = document.querySelector('[data-site-about-title]');
    if (aboutTitle) aboutTitle.textContent = 'Sobre ' + site.brand;
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
      const url = new URL(a.href);
      url.pathname = '/' + site.whatsapp;
      a.href = url.href;
    });
    return site;
  })
  .catch(error => { console.warn(error); return null; });

fetch('/api/preview').then(response => response.ok ? response.json() : null)
  .then(preview => {
    if (!preview?.local) return;
    const footer = document.querySelector('.site-footer');
    if (footer) {
      const link = document.createElement('a');
      link.href = '/admin.html';
      link.textContent = 'Gerenciar loja';
      link.className = 'manage-store-link';
      footer.append(link);
      const headerLink = document.createElement('a');
      headerLink.href = '/admin.html';
      headerLink.textContent = 'Gerenciar loja';
      headerLink.className = 'header-manage-link';
      document.querySelector('.header-actions')?.append(headerLink);
    }
  }).catch(() => {});
