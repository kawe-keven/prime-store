const nav = document.querySelector('#editorNav');
const content = document.querySelector('#editorContent');
const statusLine = document.querySelector('#editorStatus');
const areas = { site: 'Identidade e página inicial', products: 'Produtos', collections: 'Coleções', sections: 'Seções', footer: 'Rodapé e contato', policies: 'Políticas institucionais' };
let site;
let active = 'site';
let local = false;
let dirty = false;

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function changed() {
  dirty = true;
  statusLine.textContent = 'Alterações ainda não salvas.';
}
function field(parent, label, object, key, type = 'text', options = null) {
  const wrap = element('label', null, 'edit-field' + (type === 'image' || type === 'textarea' ? ' wide' : ''));
  wrap.append(element('span', label));
  const input = element(type === 'textarea' ? 'textarea' : options ? 'select' : 'input');
  if (options) {
    for (const [value, name] of options) {
      const option = element('option', name);
      option.value = value;
      input.append(option);
    }
  } else if (type !== 'textarea') {
    input.type = type === 'image' ? 'text' : type;
  }
  if (type === 'number') { input.min = '0'; input.step = '0.01'; }
  if (type === 'checkbox') input.checked = Boolean(object[key]);
  else input.value = object[key] ?? '';
  input.addEventListener('input', () => {
    object[key] = type === 'number' ? (input.value === '' ? null : Number(input.value))
      : type === 'checkbox' ? input.checked : input.value;
    if (preview) preview.src = input.value;
    changed();
  });
  wrap.append(input);
  let preview;
  if (type === 'image') {
    preview = element('img', null, 'image-preview');
    preview.alt = 'Prévia da imagem';
    if (object[key]) preview.src = object[key];
    const upload = element('input');
    upload.type = 'file';
    upload.accept = 'image/*';
    upload.addEventListener('change', () => {
      const file = upload.files[0];
      if (!file) return;
      if (file.size > 3_000_000) { statusLine.textContent = 'Escolha uma imagem de até 3 MB.'; return; }
      const reader = new FileReader();
      reader.onload = () => {
        object[key] = reader.result;
        input.value = 'Imagem enviada';
        preview.src = reader.result;
        changed();
      };
      reader.readAsDataURL(file);
    });
    wrap.append(preview, upload);
  }
  parent.append(wrap);
}
function card(title) {
  const box = element('div', null, 'edit-card');
  box.append(element('h3', title));
  const fields = element('div', null, 'edit-fields');
  box.append(fields);
  content.append(box);
  return [box, fields];
}
function collectionOptions() {
  return [['', 'Sem coleção'], ...site.collections.map(c => [c.id, c.name])];
}
function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function render() {
  if (!site) return;
  nav.replaceChildren();
  for (const [key, name] of Object.entries(areas)) {
    const button = element('button', name, active === key ? 'active' : '');
    button.onclick = () => { active = key; render(); };
    nav.append(button);
  }
  content.replaceChildren(element('h2', areas[active]));
  if (active === 'site') {
    const [, f] = card('Marca e vitrine');
    field(f, 'Nome da loja', site, 'brand');
    field(f, 'Logo opcional', site, 'logo', 'image');
    field(f, 'Título do catálogo', site, 'catalogTitle');
    field(f, 'Texto superior do banner', site.hero, 'eyebrow');
    field(f, 'Título principal', site.hero, 'title');
    field(f, 'Destaque do título', site.hero, 'emphasis');
    field(f, 'Descrição do banner', site.hero, 'description', 'textarea');
    field(f, 'Imagem do banner', site.hero, 'image', 'image');
  } else if (active === 'policies') {
    for (const policy of Object.values(site.policies || {})) {
      const [, f] = card(policy.title);
      field(f, 'Título', policy, 'title');
      field(f, 'Texto', policy, 'text', 'textarea');
    }
  } else if (active === 'footer') {
    const [, f] = card('Informações institucionais');
    field(f, 'Descrição da loja', site.footer, 'about', 'textarea');
    field(f, 'Texto de atendimento', site.footer, 'contact', 'textarea');
    field(f, 'WhatsApp com DDI e DDD', site, 'whatsapp');
  } else {
    const add = element('button', 'Adicionar ' + ({ products: 'produto', collections: 'coleção', sections: 'seção' })[active], 'primary');
    add.onclick = () => {
      if (active === 'products') site.products.unshift({ id: Math.max(0, ...site.products.map(p => p.id)) + 1, sku: 'REF-' + makeId(), name: 'Novo produto', price: null, image: '', category: 'Feminino', collectionId: '', inquiryOnly: true, description: '' });
      if (active === 'collections') site.collections.push({ id: makeId(), name: 'Nova coleção' });
      if (active === 'sections') site.sections.push({ id: makeId(), title: 'Nova seção', description: '', image: '', collectionId: '', enabled: true });
      changed(); render();
    };
    content.append(add);
    site[active].forEach((item, index) => {
      const [box, f] = card(item.name || item.title || 'Item');
      if (active === 'products') {
        field(f, 'Nome', item, 'name');
        field(f, 'Preço em R$', item, 'price', 'number');
        field(f, 'Referência', item, 'sku');
        field(f, 'Categoria', item, 'category');
        field(f, 'Coleção', item, 'collectionId', 'text', collectionOptions());
        field(f, 'Descrição', item, 'description', 'textarea');
        field(f, 'Imagem', item, 'image', 'image');
        item.inquiryOnly = true;
      } else if (active === 'collections') {
        field(f, 'Nome da coleção', item, 'name');
      } else {
        field(f, 'Título', item, 'title');
        field(f, 'Descrição', item, 'description', 'textarea');
        field(f, 'Coleção vinculada', item, 'collectionId', 'text', collectionOptions());
        field(f, 'Exibir seção', item, 'enabled', 'checkbox');
        field(f, 'Imagem da seção', item, 'image', 'image');
      }
      const remove = element('button', 'Remover item', 'remove-item');
      if (active === 'sections') {
        const move = element('button', 'Mover para cima');
        move.disabled = index === 0;
        move.onclick = () => {
          [site.sections[index - 1], site.sections[index]] = [site.sections[index], site.sections[index - 1]];
          changed(); render();
        };
        box.append(move);
      }
      remove.onclick = () => {
        if (!confirm('Remover este item da edição?')) return;
        site[active].splice(index, 1);
        changed(); render();
      };
      box.append(remove);
    });
  }
}
document.querySelector('#saveContent').onclick = async () => {
  if (!local) { statusLine.textContent = 'Exporte o conteúdo para publicar pelo projeto.'; return; }
  try {
    const response = await fetch('/api/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(site) });
    if (!response.ok) throw new Error();
    dirty = false;
    statusLine.textContent = 'Alterações salvas na vitrine local.';
  } catch { statusLine.textContent = 'Não foi possível salvar. Exporte uma cópia do conteúdo.'; }
};
document.querySelector('#exportContent').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(site, null, 2)], { type: 'application/json' }));
  const link = element('a');
  link.href = url; link.download = 'site.json'; link.click();
  URL.revokeObjectURL(url);
};
document.querySelector('#importContent').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data.hero || !data.footer || !Array.isArray(data.products) || !Array.isArray(data.collections) || !Array.isArray(data.sections)) throw new Error();
    site = data; changed(); render();
  } catch { statusLine.textContent = 'Arquivo de conteúdo inválido.'; }
  event.target.value = '';
};
window.addEventListener('beforeunload', event => {
  if (dirty) { event.preventDefault(); event.returnValue = ''; }
});
Promise.all([
  fetch('/content/site.json', { cache: 'no-store' }).then(r => r.json()),
  fetch('/api/preview').then(r => r.ok ? r.json() : null).catch(() => null)
]).then(([data, preview]) => {
  site = data; local = Boolean(preview?.local);
  statusLine.textContent = local ? 'Edição local pronta.' : 'Modo de exportação. Salve o arquivo no projeto para publicar.';
  document.querySelector('#saveContent').disabled = !local;
  render();
}).catch(() => { statusLine.textContent = 'Não foi possível carregar o conteúdo.'; });
