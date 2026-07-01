// ----- HAMBURGER MENU -----
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // INITIALIZE PORTFOLIO
  initPortfolio();

  // INITIALIZE PRICING
  initPricing();
});

// ============================================
// PORTFOLIO
// ============================================

const portfolioData = {
  campaign: [
    { type: 'image', src: 'https://picsum.photos/400/300?random=1', label: 'Campaign 1' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=2', label: 'Campaign 2' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=3', label: 'Campaign 3' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=4', label: 'Campaign 4' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=5', label: 'Campaign 5' }
  ],
  // --- UPDATED BOOK TRAILERS WITH YOUR VIDEO IDs ---
  trailers: [
    { type: 'youtube', src: 'https://www.youtube.com/embed/2VYroKZzrps', label: 'Winning Author Book' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/J8yGoqpL4Fg', label: 'Author Book' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/-yzcc4lsA3A', label: 'World Gone Mad' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/APRmKfgn_Q0', label: 'Author Book Romance' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/5bj0j3j8Q_8', label: 'Dear Missing Friend' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/PTUgWA4SMTk', label: 'Ancient Prophecy' }
  ],
  // --- UPDATED AUDIOBOOKS WITH YOUR VIDEO IDs ---
  audiobooks: [
    { type: 'youtube', src: 'https://www.youtube.com/embed/cUYFLW6tbMc', label: 'Audiobook Romance 1' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/jHx-EYsGCdA', label: 'Audiobook 2' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/L-ZFoCCyO3w', label: 'Audiobook 3' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/_9_hZ2yOJ48', label: 'Audiobook 4' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/akpOD1vrmiM', label: 'Audiobook 5' },
    { type: 'youtube', src: 'https://www.youtube.com/embed/yi0UARq1lmw', label: 'Audiobook 6' }
  ],
  social: [
    { type: 'image', src: 'https://picsum.photos/400/300?random=6', label: 'Social 1' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=7', label: 'Social 2' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=8', label: 'Social 3' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=9', label: 'Social 4' },
    { type: 'image', src: 'https://picsum.photos/400/300?random=10', label: 'Social 5' }
  ]
};

function renderPortfolio(tab) {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) {
    console.warn('Portfolio grid not found on this page');
    return;
  }

  const items = portfolioData[tab] || [];
  
  if (items.length === 0) {
    grid.innerHTML = '<p style="color:#888; text-align:center; grid-column:1/-1; padding:3rem;">No items in this category yet.</p>';
    return;
  }

  grid.innerHTML = items.map((item, index) => {
    if (item.type === 'youtube') {
      return `
        <div class="portfolio-item">
          <iframe src="${item.src}" allowfullscreen loading="lazy" title="${item.label}"></iframe>
          <span class="badge">🎬 YouTube</span>
        </div>
      `;
    } else {
      return `
        <div class="portfolio-item">
          <img src="${item.src}" alt="${item.label}" loading="lazy" />
          <span class="badge">📸 Image</span>
        </div>
      `;
    }
  }).join('');
}

function initPortfolio() {
  const tabContainer = document.querySelector('.portfolio-tabs');
  if (!tabContainer) {
    // Check if we're on portfolio page but tabs don't exist yet
    const grid = document.getElementById('portfolioGrid');
    if (grid) {
      // If grid exists but no tabs, render campaign by default
      renderPortfolio('campaign');
    }
    return;
  }

  // Set up tab click handlers
  tabContainer.addEventListener('click', function(e) {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;

    // Update active state
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Render the selected tab
    renderPortfolio(btn.dataset.tab);
  });

  // Find active tab or use first
  let activeTab = document.querySelector('.tab-btn.active');
  if (!activeTab) {
    activeTab = document.querySelector('.tab-btn');
    if (activeTab) activeTab.classList.add('active');
  }

  if (activeTab) {
    renderPortfolio(activeTab.dataset.tab);
  }
}

// ============================================
// PRICING
// ============================================

const pricingData = [
  {
    name: 'Social Media Setup',
    tiers: [
      { label: 'Essential', price: '$500', features: ['Basic social setup', '1 platform managed', 'Monthly performance report'], best: false },
      { label: 'Professional', price: '$850', features: ['Full social setup', '3 platforms managed', 'Advanced analytics', 'Content calendar'], best: true },
      { label: 'Premium', price: '$1,200', features: ['Full setup + ads', '5 platforms managed', 'Custom dashboard', 'Dedicated account manager'], best: false }
    ]
  },
  {
    name: 'Social Management',
    tiers: [
      { label: 'Starter', price: '$199/mo', features: ['3 posts per week', 'Community engagement', 'Basic analytics'], best: false },
      { label: 'Growth', price: '$399/mo', features: ['5 posts per week', 'Stories + Reels', 'In-depth reports', 'Monthly strategy call'], best: true },
      { label: 'Premium', price: '$699/mo', features: ['Daily posts', 'Influencer outreach', 'Full funnel tracking', 'Weekly strategy calls'], best: false }
    ]
  },
  {
    name: 'Content Creation',
    tiers: [
      { label: 'Starter', price: '$149/mo', features: ['4 graphics per month', '1 short video', 'Copywriting'], best: false },
      { label: 'Growth', price: '$299/mo', features: ['8 graphics per month', '3 short videos', 'Content strategy'], best: true },
      { label: 'Premium', price: '$499/mo', features: ['Unlimited graphics', '5 videos per month', 'Full content suite', 'Brand voice guide'], best: false }
    ]
  },
  {
    name: 'Graphic Design',
    tiers: [
      { label: 'Starter', price: '$199/mo', features: ['5 custom designs', '2 revision rounds', 'Basic brand assets'], best: false },
      { label: 'Growth', price: '$399/mo', features: ['12 custom designs', '5 revision rounds', 'Full brand kit', 'Style guide'], best: true },
      { label: 'Premium', price: '$599/mo', features: ['Unlimited designs', 'Priority revisions', 'Animation & motion graphics', 'Brand strategy'], best: false }
    ]
  },
  {
    name: 'Author Branding',
    tiers: [
      { label: 'Starter', price: '$299/mo', features: ['Logo + color palette', 'Author bio development', 'Social media templates'], best: false },
      { label: 'Growth', price: '$499/mo', features: ['Full visual identity', 'Complete media kit', 'Website design', 'Press kit'], best: true },
      { label: 'Premium', price: '$799/mo', features: ['Complete brand identity', 'Book trailer integration', 'Full press package', 'Brand launch strategy'], best: false }
    ]
  },
  {
    name: 'Strategy & Analytics',
    tiers: [
      { label: 'Starter', price: '$149/mo', features: ['Monthly performance report', '1 channel analysis', 'Basic insights'], best: false },
      { label: 'Growth', price: '$299/mo', features: ['Biweekly reports', '3 channel analysis', 'Competitor analysis', 'Growth recommendations'], best: true },
      { label: 'Premium', price: '$499/mo', features: ['Weekly deep-dive reports', 'Unlimited channels', 'ROI modeling', 'Predictive analytics'], best: false }
    ]
  }
];

function renderPricing() {
  const grid = document.getElementById('pricingGrid');
  if (!grid) {
    console.warn('Pricing grid not found on this page');
    return;
  }

  if (!pricingData || pricingData.length === 0) {
    grid.innerHTML = '<p style="color:#888; text-align:center; padding:3rem;">Pricing information coming soon.</p>';
    return;
  }

  let html = '';
  
  pricingData.forEach(service => {
    // Check if any tier has 'best' flag
    const hasBest = service.tiers.some(t => t.best === true);
    
    let tiersHTML = '';
    service.tiers.forEach(t => {
      const bestBadge = t.best ? '<span class="best">★ Best Value</span>' : '';
      const featuresHTML = t.features.map(f => `<li><i class="fas fa-check-circle"></i>${f}</li>`).join('');
      
      tiersHTML += `
        <div class="tier-block">
          <div class="tier-header">
            <span class="tier-label">${t.label}</span>
            <span class="tier-price">${t.price}</span>
            ${bestBadge}
          </div>
          <ul class="tier-features">
            ${featuresHTML}
          </ul>
          <a href="contact.html" class="btn tier-btn">Get Started</a>
        </div>
      `;
    });

    html += `
      <div class="pricing-card ${hasBest ? 'featured' : ''}">
        <h4 class="service-name">${service.name}</h4>
        ${tiersHTML}
      </div>
    `;
  });

  grid.innerHTML = html;
}

function initPricing() {
  renderPricing();
}