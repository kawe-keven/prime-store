const categoryPalette = {
  Feminino: ['#f4e9df', '#d4a3a3', '#7a4b52'],
  Masculino: ['#dfe5e1', '#7a8b84', '#2d3f3b'],
  'Acessórios': ['#efe4d5', '#ba8f67', '#5f4334'],
  Novidades: ['#f5eddc', '#c6ab82', '#7b5647']
};

const createProductImage = (title, category, palette = ['#f4e9df', '#d4a3a3', '#7a4b52']) => {
  const safeTitle = (title || category || 'Prime Story')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const [light, accent, dark] = palette || ['#f4e9df', '#d4a3a3', '#7a4b52'];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${light}" />
          <stop offset="60%" stop-color="${accent}" />
          <stop offset="100%" stop-color="${dark}" />
        </linearGradient>
      </defs>
      <rect width="800" height="1000" fill="url(#bg)" />
      <circle cx="640" cy="150" r="120" fill="rgba(255,255,255,0.18)" />
      <path d="M130 820C210 650 320 570 400 570C510 570 610 650 750 820V1000H130V820Z" fill="rgba(255,255,255,0.16)" />
      <rect x="210" y="190" width="380" height="540" rx="46" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.42)" />
      <text x="400" y="445" text-anchor="middle" fill="#fff" font-size="54" font-weight="700" font-family="Arial, sans-serif" letter-spacing="4">${safeTitle}</text>
      <text x="400" y="520" text-anchor="middle" fill="rgba(255,255,255,0.92)" font-size="26" font-family="Arial, sans-serif" letter-spacing="8">${category}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const products = [
  {
    "id": 1,
    "sku": "LOOK-01",
    "name": "Vestido branco acetinado",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-02.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTeXNbkWVh/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 2,
    "sku": "LOOK-02",
    "name": "Vestido amarelo",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-03.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTeM0-xVLQ/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 3,
    "sku": "LOOK-03",
    "name": "Vestido branco midi",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-04.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTc9QYEcSj/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 4,
    "sku": "LOOK-04",
    "name": "Vestido branco com saia em camadas",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-05.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTb0pRkS7B/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 5,
    "sku": "LOOK-05",
    "name": "Conjunto vermelho",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-06.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTbo-ukaMb/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 6,
    "sku": "LOOK-06",
    "name": "Look listrado azul e branco",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-07.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTa7urEcVv/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 7,
    "sku": "LOOK-07",
    "name": "Look branco com shorts vermelho",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-08.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTaqkjEdo0/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  },
  {
    "id": 8,
    "sku": "LOOK-08",
    "name": "Vestido verde",
    "category": "Feminino",
    "price": null,
    "stock": null,
    "sizes": [],
    "inquiryOnly": true,
    "image": "/public/assets/instagram/perfil-09.jpg",
    "source": "https://www.instagram.com/_primestory/p/DhTak0BRu48/",
    "description": "Consulte preço, tamanhos e disponibilidade pelo WhatsApp."
  }
];

const defaultProducts = [...products];

const catalogModel = {
  categories: ['Todos', 'Feminino', 'Masculino', 'Acessórios'],
  categoryPalette,
  products: defaultProducts,

  loadFromStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        const stored = localStorage.getItem('prime-catalog-instagram-v1');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            this.products = parsed;
            return;
          }
        }
      } catch (e) {
        console.warn('Erro ao carregar catálogo customizado:', e);
      }
    }
    this.products = [...defaultProducts];
  },

  saveToStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem('prime-catalog-instagram-v1', JSON.stringify(this.products));
      } catch (e) {
        console.error('Erro ao salvar catálogo customizado:', e);
      }
    }
  },

  getAll() {
    this.loadFromStorage();
    return this.products;
  },

  getById(id) {
    this.loadFromStorage();
    const numId = Number(id);
    return this.products.find(p => p.id === numId) || null;
  },

  getByCategory(category) {
    this.loadFromStorage();
    if (!category || category === 'Todos') return this.products;
    if (category === 'Novidades') return this.products.filter(p => p.inquiryOnly || p.tag === 'novo');
    return this.products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  },

  updateProduct(id, updatedData) {
    this.loadFromStorage();
    const numId = Number(id);
    const index = this.products.findIndex(p => p.id === numId);
    if (index === -1) return { success: false, message: 'Produto não encontrado.' };

    this.products[index] = {
      ...this.products[index],
      ...updatedData,
      id: numId,
      price: Number(updatedData.price) || this.products[index].price,
      stock: parseInt(updatedData.stock, 10) >= 0 ? parseInt(updatedData.stock, 10) : this.products[index].stock
    };

    this.saveToStorage();
    return { success: true, product: this.products[index] };
  },

  addProduct(newProductData) {
    this.loadFromStorage();
    const maxId = this.products.reduce((max, p) => Math.max(max, p.id || 0), 0);
    const newId = maxId + 1;
    const product = {
      id: newId,
      sku: newProductData.sku || `PS-NOVO-${newId}`,
      name: newProductData.name || 'Nova Peça Prime',
      category: newProductData.category || 'Feminino',
      price: Number(newProductData.price) || 199,
      stock: parseInt(newProductData.stock, 10) || 5,
      tag: newProductData.tag || 'novo',
      sizes: newProductData.sizes || ['P', 'M', 'G'],
      image: newProductData.image || createProductImage(newProductData.name, newProductData.category),
      description: newProductData.description || 'Peça autoral desenvolvida com exclusividade na Boutique Prime Story.',
      composition: newProductData.composition || 'Tecido nobre selecionado'
    };

    this.products.unshift(product);
    this.saveToStorage();
    return { success: true, product };
  },

  deleteProduct(id) {
    this.loadFromStorage();
    const numId = Number(id);
    this.products = this.products.filter(p => p.id !== numId);
    this.saveToStorage();
    return { success: true };
  },

  resetDefaults() {
    this.products = [...defaultProducts];
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('prime-catalog-instagram-v1');
    }
    return { success: true, products: this.products };
  }
};

// Carrega dados iniciais do storage se houver
catalogModel.loadFromStorage();

if (typeof window !== 'undefined') {
  window.PrimeVisuals = window.PrimeVisuals || {};
  window.PrimeVisuals.categoryPalette = categoryPalette;
  window.PrimeVisuals.createProductImage = createProductImage;

  window.PrimeModels = window.PrimeModels || {};
  window.PrimeModels.catalog = catalogModel;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { catalogModel, products, categoryPalette };
}
