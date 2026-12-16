const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.site-nav');

const closeMenu = () => {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
  document.body.style.overflow = '';
};

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(willOpen));
    navigation.classList.toggle('is-open', willOpen);
    document.body.style.overflow = willOpen ? 'hidden' : '';
  });
  navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let revealObserver;

if (reduceMotion || !('IntersectionObserver' in window)) {
  document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
} else {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));
}

document.querySelectorAll('#year').forEach((year) => {
  year.textContent = new Date().getFullYear();
});

// Keep the original text available until the complete label has loaded.
const labelsRoot = new URL('assets/labels/', document.currentScript.src);
function showLabel(element, phrase, file) {
  const image = new Image();
  image.alt = '';
  image.className = 'fixed-label';
  image.onload = () => {
    if (element.textContent !== phrase) return;
    const text = document.createElement('span');
    text.className = 'sr-only';
    text.append(...element.childNodes);
    element.append(text, image);
  };
  image.src = new URL(file + '.png', labelsRoot);
}

const fixedPhrases = new Map([
  ["© 2027 noop noop", "copyright-2027"],
  ["EMAIL", "email"],
  ["INSTAGRAM", "instagram"],
  ["NAVER BLOG", "naver-blog"],
  ["HOMEWEAR FOR GOOD NIGHTS", "homewear-for-good-nights"],
  ["SCROLL", "scroll"],
  ["ONE FIT, EVERY YOU", "one-fit-every-you"],
  ["OUR PROMISE", "our-promise"],
  ["SAY HELLO", "say-hello"],
  ["Email", "blue-email"],
  ["Instagram", "blue-instagram"],
  ["Store", "blue-store"],
  ["SHOP", "blue-shop"],
  ["FOUNDER'S STORY", "blue-founder-s-story"],
  ["LET'S TALK", "blue-let-s-talk"],
  ["CURATED FOR YOUR NIGHT", "blue-curated-for-your-night"],
  ["LATEST STORIES", "blue-latest-stories"],
  ["noop noop", "blue-noop-noop"],
  ["NOOP NOOP", "noop-noop"],
  ["BRAND SCENE 01", "brand-scene-01"],
  ["THE BEGINNING", "the-beginning"],
  ["THE HARDEST PART", "the-hardest-part"],
  ["OUR STANDARD", "our-standard"],
  ["ONE CUSTOMER", "one-customer"],
  ["TIMELINE", "timeline"],
  ["CONTACT NOOP NOOP", "contact-noop-noop"],
  ["ABOUT NOOP NOOP", "about-noop-noop"],
  ["OUR NIGHTWEAR", "our-nightwear"],
  ["JOURNAL", "journal"],
  ["ALL PRODUCTS", "all-products"],
  ["NOOP NOOP JOURNAL", "noop-noop-journal"],
  ["© 2026 noop noop", "copyright-2026"],
  ["SOFT HOURS", "soft-hours"],
  ["UNI-FIT", "uni-fit"],
  ["GOOD NIGHT", "good-night"],
  ["BETTER MORNING", "better-morning"],
]);

function applyFixedPhrases() {
  const selectors = [
    '.footer-bottom > span', '.footer-contact-links a', '.message-bar > span',
    '.section-meta > span', '.eyebrow', '.contact-option > span',
    '.rd-scrub__kicker', '.rd-scrub__cue > span', '.post-tags > span',
    '.about-hero-image figcaption > span'
  ];
  document.querySelectorAll(selectors.join(',')).forEach((label) => {
    const phrase = label.textContent;
    const file = fixedPhrases.get(phrase);
    if (file) showLabel(label, phrase, file);
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applyFixedPhrases, { once: true });
} else {
  applyFixedPhrases();
}

function markCollectionLabel(element) {
  const node = element.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE) return;
  const match = node.data.match(/\[ Uni-Fit \] Pure|\[ Breeze \]|Uni-Fit/);
  if (!match) return;
  const label = document.createElement('span');
  label.textContent = match[0];
  const token = node.splitText(match.index);
  token.splitText(match[0].length);
  token.replaceWith(label);
  const artwork = { 'Uni-Fit': 'uni-fit-title', '[ Uni-Fit ] Pure': 'uni-fit-pure', '[ Breeze ]': 'breeze' };
  showLabel(label, match[0], artwork[match[0]]);
}
document.querySelectorAll('article p').forEach(markCollectionLabel);

const observeNewReveal = (item) => {
  if (reduceMotion || !revealObserver) item.classList.add('is-visible');
  else revealObserver.observe(item);
};

const createProductCard = (product, index) => {
  const card = document.createElement('article');
  card.className = 'product-card reveal';

  const hasPurchaseUrl = typeof product.url === 'string' && product.url.trim() !== '';
  const productPrice = Number.parseInt(String(product.price ?? '').replace(/[^0-9-]/g, ''), 10) || 0;
  const destination = hasPurchaseUrl ? product.url : 'index.html#contact';
  const imageLink = document.createElement('a');
  imageLink.className = 'product-image';
  imageLink.href = destination;
  imageLink.setAttribute('aria-label', product.name + (hasPurchaseUrl ? ' 구매 페이지 열기' : ' 문의하기'));
  if (hasPurchaseUrl) {
    imageLink.target = '_blank';
    imageLink.rel = 'noopener noreferrer';
  }

  const image = document.createElement('img');
  image.src = product.image;
  image.alt = product.name;
  image.loading = index < 3 ? 'eager' : 'lazy';
  image.decoding = 'async';
  imageLink.append(image);

  const info = document.createElement('div');
  info.className = 'product-info';
  const copy = document.createElement('div');
  copy.className = 'product-copy';
  const name = document.createElement('h3');
  name.textContent = product.name;
  markCollectionLabel(name);
  const tagline = document.createElement('p');
  tagline.className = 'product-tagline';
  tagline.textContent = product.tagline || '';
  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = productPrice ? productPrice.toLocaleString('ko-KR') + '원' : '공식몰에서 가격 확인';

  const actions = document.createElement('div');
  actions.className = 'product-actions';
  const cartButton = document.createElement('button');
  cartButton.type = 'button';
  cartButton.className = 'buy-button cart-add-button';
  cartButton.dataset.cartAdd = '';
  cartButton.dataset.name = product.name;
  cartButton.dataset.price = String(productPrice);
  if (hasPurchaseUrl) cartButton.dataset.url = product.url;
  cartButton.innerHTML = '장바구니 담기 <span aria-hidden="true">＋</span>';

  const actionLink = document.createElement('a');
  actionLink.className = 'buy-button';
  actionLink.href = destination;
  actionLink.setAttribute('aria-label', product.name + (hasPurchaseUrl ? ' 구매하기' : ' 문의하기'));
  if (hasPurchaseUrl) {
    actionLink.target = '_blank';
    actionLink.rel = 'noopener noreferrer';
  }
  actionLink.innerHTML = (hasPurchaseUrl ? '구매하기' : '제품 문의') + ' <span aria-hidden="true">↗</span>';

  copy.append(name, tagline, price);
  actions.append(cartButton, actionLink);
  info.append(copy, actions);
  card.append(imageLink, info);
  return card;
};

const renderProducts = async (grid) => {
  try {
    const response = await fetch('products.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('제품 데이터를 불러오지 못했습니다: ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data.products)) throw new Error('제품 데이터 형식이 올바르지 않습니다.');

    const limit = Number.parseInt(grid.dataset.limit || '', 10);
    let products = data.products.slice();
    if (grid.dataset.excludeFeature === 'true') {
      products = products.filter((product) => product.name !== '[ Uni-Fit ] Pure - 퓨어 블루메리 파자마');
    }
    if (Number.isFinite(limit)) products = products.slice(0, limit);
    grid.replaceChildren();
    products.forEach((product, index) => {
      const card = createProductCard(product, index);
      grid.append(card);
      observeNewReveal(card);
    });

    if (!products.length) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'products-status';
      emptyMessage.textContent = '현재 준비된 제품이 없습니다.';
      grid.append(emptyMessage);
    }
  } catch (error) {
    const status = document.createElement('p');
    status.className = 'products-status';
    status.textContent = '제품을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
    grid.replaceChildren(status);
    console.error(error);
  }
};

const renderFeaturedProduct = async (container) => {
  try {
    const response = await fetch('products.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('대표 제품 데이터를 불러오지 못했습니다: ' + response.status);
    const data = await response.json();
    const product = Array.isArray(data.products)
      ? data.products.find((item) => item.name === '[ Uni-Fit ] Pure - 퓨어 블루메리 파자마')
      : null;
    if (!product) throw new Error('대표 제품을 찾을 수 없습니다.');

    const destination = product.url || 'index.html#contact';
    const media = document.createElement('div');
    media.className = 'featured-media reveal';
    const imageLink = document.createElement('a');
    imageLink.href = destination;
    imageLink.target = '_blank';
    imageLink.rel = 'noopener noreferrer';
    imageLink.setAttribute('aria-label', product.name + ' 스토어에서 보기');
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.name;
    image.decoding = 'async';
    imageLink.append(image);
    media.append(imageLink);

    const content = document.createElement('div');
    content.className = 'featured-content reveal';
    const meta = document.createElement('div');
    meta.className = 'section-meta';
    meta.innerHTML = '<span>01</span><span>CURATED PICK</span>';
    const title = document.createElement('h2');
    title.textContent = product.name;
    markCollectionLabel(title);
    const tagline = document.createElement('p');
    tagline.className = 'featured-tagline';
    tagline.textContent = product.tagline || '';
    const featuredPrice = Number.parseInt(String(product.price ?? '').replace(/[^0-9-]/g, ''), 10) || 0;
    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = featuredPrice ? `${featuredPrice.toLocaleString('ko-KR')}원` : '스토어에서 가격 보기';
    const actions = document.createElement('div');
    actions.className = 'featured-actions';
    const cartButton = document.createElement('button');
    cartButton.type = 'button';
    cartButton.className = 'action-link cart-add-button';
    cartButton.dataset.cartAdd = '';
    cartButton.dataset.name = product.name;
    cartButton.dataset.price = String(featuredPrice);
    if (product.url) cartButton.dataset.url = product.url;
    cartButton.innerHTML = '장바구니 담기 <span aria-hidden="true">＋</span>';
    const action = document.createElement('a');
    action.className = 'action-link';
    action.href = destination;
    action.target = '_blank';
    action.rel = 'noopener noreferrer';
    action.innerHTML = '구매하기 <span aria-hidden="true">↗</span>';
    actions.append(cartButton, action);
    content.append(meta, title, tagline, price, actions);

    container.replaceChildren(media, content);
    observeNewReveal(media);
    observeNewReveal(content);
  } catch (error) {
    const status = document.createElement('p');
    status.className = 'products-status';
    status.textContent = '대표 제품을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
    container.replaceChildren(status);
    console.error(error);
  }
};

const formatStoryDate = (value) => {
  const date = new Date(String(value || '') + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return value || '';
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
};

const storyHref = (post) => {
  if (post.url) return /^https?:\/\//.test(post.url) ? post.url : 'story/' + post.url;
  return 'story/post.html?id=' + encodeURIComponent(post.id || '');
};

const renderHomeStories = async (grid) => {
  try {
    const response = await fetch('story/posts.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('글 목록을 불러오지 못했습니다: ' + response.status);
    const posts = await response.json();
    if (!Array.isArray(posts)) throw new Error('글 목록 형식이 올바르지 않습니다.');

    const latest = posts.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).slice(0, 3);
    grid.replaceChildren();
    latest.forEach((post, index) => {
      const article = document.createElement('article');
      article.className = 'journal-card reveal';
      const link = document.createElement('a');
      link.href = storyHref(post);
      if (/^https?:\/\//.test(link.href) && !link.href.startsWith(location.origin)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      const number = document.createElement('span');
      number.className = 'journal-number';
      number.textContent = String(index + 1).padStart(2, '0');
      const time = document.createElement('time');
      time.dateTime = post.date || '';
      time.textContent = formatStoryDate(post.date);
      const title = document.createElement('h3');
      title.textContent = post.title || '(제목 없음)';
      const summary = document.createElement('p');
      summary.textContent = post.summary || '';
      const arrow = document.createElement('b');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '↗';
      link.append(number, time, title, summary, arrow);
      article.append(link);
      grid.append(article);
      observeNewReveal(article);
    });
  } catch (error) {
    const status = document.createElement('p');
    status.className = 'stories-status';
    status.textContent = '이야기를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
    grid.replaceChildren(status);
    console.error(error);
  }
};

document.querySelectorAll('[data-product-grid]').forEach(renderProducts);
document.querySelectorAll('[data-product-feature]').forEach(renderFeaturedProduct);
document.querySelectorAll('[data-story-grid]').forEach(renderHomeStories);
