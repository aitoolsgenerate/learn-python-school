import type { CssProject } from '../types';

export const CSS_PROJECTS: CssProject[] = [
  {
    number: 1,
    slug: 'personal-profile-card',
    title: 'Personal Profile Card',
    difficulty: 'Beginner',
    description:
      'Build a polished developer profile card with avatar initials, role subtitle, bio text, skill tags, and an interactive contact button.',
    steps: [
      'Center the .profile-card inside the page using Flexbox on body or margin: 24px auto.',
      'Style the card with max-width: 340px, white background, 16px border-radius, and subtle box-shadow.',
      'Create a circular .avatar badge using border-radius: 50% and CSS Blue (#1572B6).',
      'Style .skills with display: flex, flex-wrap: wrap, and clean spacing around each skill item.',
      'Add a hover transition on .contact-btn that shifts background color smoothly.',
    ],
    starterHtml: `<div class="profile-card">
  <div class="avatar">AL</div>
  <h2 class="name">Ava Lin</h2>
  <p class="role">Frontend Developer &amp; CSS Instructor</p>
  <p class="bio">Building accessible, responsive web interfaces with semantic HTML5 and modern CSS.</p>
  <div class="skills">
    <span>HTML5</span>
    <span>CSS Grid</span>
    <span>Flexbox</span>
  </div>
  <button class="contact-btn">Connect</button>
</div>`,
    starterCss: `body {
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  padding: 24px;
}

.profile-card {
  /* Add card styling here */
}

.avatar {
  /* Make circular badge */
}`,
    completedHtml: `<div class="profile-card">
  <div class="avatar">AL</div>
  <h2 class="name">Ava Lin</h2>
  <p class="role">Frontend Developer &amp; CSS Instructor</p>
  <p class="bio">Building accessible, responsive web interfaces with semantic HTML5 and modern CSS.</p>
  <div class="skills">
    <span>HTML5</span>
    <span>CSS Grid</span>
    <span>Flexbox</span>
  </div>
  <button class="contact-btn">Connect</button>
</div>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

.profile-card {
  width: 100%;
  max-width: 340px;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 28px 24px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(16, 36, 58, 0.08);
}

.avatar {
  width: 72px;
  height: 72px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background-color: #1572b6;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
}

.name {
  margin: 0 0 4px;
  color: #10243a;
  font-size: 22px;
}

.role {
  margin: 0 0 12px;
  color: #1572b6;
  font-size: 14px;
  font-weight: 600;
}

.bio {
  margin: 0 0 18px;
  color: #475569;
  font-size: 14px;
  line-height: 1.5;
}

.skills {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.skills span {
  padding: 5px 10px;
  border-radius: 6px;
  background-color: #f4f6fa;
  color: #10243a;
  font-size: 12px;
  font-weight: 600;
}

.contact-btn {
  width: 100%;
  padding: 11px 16px;
  border: none;
  border-radius: 8px;
  background-color: #1572b6;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.contact-btn:hover {
  background-color: #10243a;
}`,
  },
  {
    number: 2,
    slug: 'responsive-navigation-bar',
    title: 'Responsive Navigation Bar',
    difficulty: 'Beginner',
    description:
      'Design a responsive top navigation bar that aligns brand logo and links horizontally on desktop and stacks cleanly on small mobile viewports.',
    steps: [
      'Turn .navbar into a flex container with justify-content: space-between and align-items: center.',
      'Style .nav-links with display: flex, list-style: none, and gap: 18px.',
      'Remove underlines from anchor tags and add a smooth hover background or color change.',
      'Highlight .nav-cta in CSS Blue (#1572B6) with white text.',
      'Add an @media (max-width: 600px) rule to stack .navbar vertically on phones.',
    ],
    starterHtml: `<header class="navbar">
  <div class="brand">CSS Studio</div>
  <ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#lessons">Lessons</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#start" class="nav-cta">Get Started</a></li>
  </ul>
</header>`,
    starterCss: `body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.navbar {
  background-color: #10243a;
  color: #ffffff;
  padding: 14px 24px;
}

.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
}`,
    completedHtml: `<header class="navbar">
  <div class="brand">CSS Studio</div>
  <ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#lessons">Lessons</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#start" class="nav-cta">Get Started</a></li>
  </ul>
</header>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background-color: #10243a;
  color: #ffffff;
  padding: 14px 24px;
}

.brand {
  font-size: 18px;
  font-weight: 700;
}

.nav-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav-links a {
  color: #e2e8f0;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: #ffffff;
}

.nav-links .nav-cta {
  padding: 8px 14px;
  border-radius: 6px;
  background-color: #1572b6;
  color: #ffffff;
  font-weight: 600;
}

.nav-links .nav-cta:hover {
  background-color: #0878e8;
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .nav-links {
    flex-wrap: wrap;
    gap: 12px;
  }
}`,
  },
  {
    number: 3,
    slug: 'login-form-design',
    title: 'Login Form Design',
    difficulty: 'Beginner',
    description:
      'Style a modern, accessible sign-in form with crisp labels, full-width border-box inputs, focus highlights, and a full-width submit button.',
    steps: [
      'Apply * { box-sizing: border-box; } so width: 100% inputs stay inside their container.',
      'Style .login-card with max-width: 380px, white background, rounded corners, and padding.',
      'Style labels as block elements with clear margin-bottom spacing.',
      'Add border, padding, and :focus outline styling to input fields.',
      'Create a high-contrast submit button with hover feedback.',
    ],
    starterHtml: `<div class="login-wrapper">
  <form class="login-card">
    <h2>Student Sign In</h2>
    <div class="field">
      <label for="email">Email Address</label>
      <input id="email" type="email" placeholder="student@example.com" />
    </div>
    <div class="field">
      <label for="pw">Password</label>
      <input id="pw" type="password" placeholder="Enter password" />
    </div>
    <button type="submit" class="submit-btn">Sign In</button>
  </form>
</div>`,
    starterCss: `body {
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

.login-card {
  max-width: 380px;
  margin: 0 auto;
  background-color: #ffffff;
  padding: 24px;
}`,
    completedHtml: `<div class="login-wrapper">
  <form class="login-card">
    <h2>Student Sign In</h2>
    <div class="field">
      <label for="email">Email Address</label>
      <input id="email" type="email" placeholder="student@example.com" />
    </div>
    <div class="field">
      <label for="pw">Password</label>
      <input id="pw" type="password" placeholder="Enter password" />
    </div>
    <button type="submit" class="submit-btn">Sign In</button>
  </form>
</div>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

.login-wrapper {
  width: 100%;
  max-width: 380px;
}

.login-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 10px 25px rgba(16, 36, 58, 0.08);
}

.login-card h2 {
  margin: 0 0 20px;
  color: #10243a;
  font-size: 22px;
}

.field {
  margin-bottom: 16px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}

input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  color: #10243a;
  transition: border-color 0.2s ease;
}

input:focus {
  outline: 2px solid #1572b6;
  outline-offset: 1px;
  border-color: #1572b6;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background-color: #1572b6;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.submit-btn:hover {
  background-color: #10243a;
}`,
  },
  {
    number: 4,
    slug: 'animated-button',
    title: 'Animated Button',
    difficulty: 'Intermediate',
    description:
      'Create interactive CSS buttons featuring hover lift transforms, sliding arrow motion, and an animated gradient sheen.',
    steps: [
      'Build a base .magic-btn with inline-flex alignment, padding, and smooth transitions.',
      'Shift the button upward with transform: translateY(-3px) and add a soft shadow on :hover.',
      'Animate the nested .arrow span horizontally when the button is hovered.',
      'Add an :active press-down effect (transform: translateY(0)) for tactile feedback.',
    ],
    starterHtml: `<div class="btn-stage">
  <button class="magic-btn">
    <span>Launch CSS Lab</span>
    <span class="arrow">&rarr;</span>
  </button>
</div>`,
    starterCss: `.btn-stage {
  padding: 40px;
  text-align: center;
  font-family: Arial, sans-serif;
}

.magic-btn {
  padding: 14px 26px;
  border: none;
  border-radius: 10px;
  background-color: #1572b6;
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;
}`,
    completedHtml: `<div class="btn-stage">
  <button class="magic-btn">
    <span>Launch CSS Lab</span>
    <span class="arrow">&rarr;</span>
  </button>
</div>`,
    completedCss: `body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
}

.magic-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #1572b6, #0878e8);
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(21, 114, 182, 0.28);
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.magic-btn .arrow {
  display: inline-block;
  transition: transform 0.22s ease;
}

.magic-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 24px rgba(21, 114, 182, 0.36);
}

.magic-btn:hover .arrow {
  transform: translateX(5px);
}

.magic-btn:active {
  transform: translateY(0);
}`,
  },
  {
    number: 5,
    slug: 'image-gallery',
    title: 'Image Gallery',
    difficulty: 'Intermediate',
    description:
      'Construct a responsive CSS Grid photo gallery with uniform SVG/image tiles, hover zoom, and clean captions.',
    steps: [
      'Use CSS Grid with repeat(auto-fit, minmax(170px, 1fr)) and gap: 16px on .gallery.',
      'Style each .photo-card with overflow: hidden and rounded corners.',
      'Make images fill their boxes smoothly with width: 100%, display: block, and transition: transform 0.3s ease.',
      'Scale images slightly on .photo-card:hover img for a crisp lightbox feel.',
    ],
    starterHtml: `<div class="gallery">
  <figure class="photo-card">
    <div class="art art-1">Grid Layout</div>
    <figcaption>Responsive Columns</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-2">Flexbox Row</div>
    <figcaption>Flexible Alignment</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-3">Transitions</div>
    <figcaption>Smooth Motion</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-4">Variables</div>
    <figcaption>Design Tokens</figcaption>
  </figure>
</div>`,
    starterCss: `body {
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  padding: 20px;
}

.gallery {
  /* Add CSS Grid layout */
}

.photo-card {
  margin: 0;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
}`,
    completedHtml: `<div class="gallery">
  <figure class="photo-card">
    <div class="art art-1">Grid Layout</div>
    <figcaption>Responsive Columns</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-2">Flexbox Row</div>
    <figcaption>Flexible Alignment</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-3">Transitions</div>
    <figcaption>Smooth Motion</figcaption>
  </figure>
  <figure class="photo-card">
    <div class="art art-4">Variables</div>
    <figcaption>Design Tokens</figcaption>
  </figure>
</div>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
}

.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 16px;
}

.photo-card {
  margin: 0;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.photo-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(16, 36, 58, 0.1);
}

.art {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
  font-size: 16px;
  transition: transform 0.3s ease;
}

.photo-card:hover .art {
  transform: scale(1.06);
}

.art-1 { background: linear-gradient(135deg, #1572b6, #33a9dc); }
.art-2 { background: linear-gradient(135deg, #10243a, #1e40af); }
.art-3 { background: linear-gradient(135deg, #e34f26, #f97316); }
.art-4 { background: linear-gradient(135deg, #0f766e, #19c37d); }

figcaption {
  padding: 12px 14px;
  font-size: 13px;
  font-weight: 600;
  color: #10243a;
}`,
  },
  {
    number: 6,
    slug: 'pricing-cards',
    title: 'Pricing Cards',
    difficulty: 'Intermediate',
    description:
      'Lay out a 3-tier SaaS pricing comparison section with CSS Grid, highlighting the recommended tier cleanly.',
    steps: [
      'Arrange the three .plan cards inside .pricing-grid with repeat(auto-fit, minmax(200px, 1fr)).',
      'Use Flexbox column layout on .plan so buttons align along the bottom edge evenly.',
      'Highlight .plan.featured with a CSS Blue border and elevated shadow.',
      'Style the feature lists with clean padding and subtle divider borders.',
    ],
    starterHtml: `<section class="pricing-grid">
  <div class="plan">
    <h3>Starter</h3>
    <div class="price">$0<span>/mo</span></div>
    <ul>
      <li>55 CSS Chapters</li>
      <li>Live Editor</li>
      <li>Local Progress</li>
    </ul>
    <button>Choose Starter</button>
  </div>
  <div class="plan featured">
    <h3>Pro Track</h3>
    <div class="price">$19<span>/mo</span></div>
    <ul>
      <li>All 10 CSS Projects</li>
      <li>Interactive Quizzes</li>
      <li>Certificate Track</li>
    </ul>
    <button>Choose Pro</button>
  </div>
  <div class="plan">
    <h3>Team</h3>
    <div class="price">$49<span>/mo</span></div>
    <ul>
      <li>Classroom Seats</li>
      <li>Shared Snippets</li>
      <li>Priority Support</li>
    </ul>
    <button>Choose Team</button>
  </div>
</section>`,
    starterCss: `body {
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  padding: 20px;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.plan {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  padding: 20px;
}`,
    completedHtml: `<section class="pricing-grid">
  <div class="plan">
    <h3>Starter</h3>
    <div class="price">$0<span>/mo</span></div>
    <ul>
      <li>55 CSS Chapters</li>
      <li>Live Editor</li>
      <li>Local Progress</li>
    </ul>
    <button>Choose Starter</button>
  </div>
  <div class="plan featured">
    <h3>Pro Track</h3>
    <div class="price">$19<span>/mo</span></div>
    <ul>
      <li>All 10 CSS Projects</li>
      <li>Interactive Quizzes</li>
      <li>Certificate Track</li>
    </ul>
    <button>Choose Pro</button>
  </div>
  <div class="plan">
    <h3>Team</h3>
    <div class="price">$49<span>/mo</span></div>
    <ul>
      <li>Classroom Seats</li>
      <li>Shared Snippets</li>
      <li>Priority Support</li>
    </ul>
    <button>Choose Team</button>
  </div>
</section>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 18px;
  align-items: stretch;
}

.plan {
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 24px;
  color: #10243a;
}

.plan.featured {
  border: 2px solid #1572b6;
  box-shadow: 0 12px 26px rgba(21, 114, 182, 0.14);
}

.plan h3 {
  margin: 0 0 8px;
  font-size: 18px;
}

.price {
  font-size: 32px;
  font-weight: 800;
  color: #1572b6;
  margin-bottom: 16px;
}

.price span {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
}

.plan ul {
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  flex: 1;
}

.plan li {
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
  color: #475569;
}

.plan button {
  width: 100%;
  padding: 11px;
  border: 1px solid #1572b6;
  border-radius: 8px;
  background-color: #ffffff;
  color: #1572b6;
  font-weight: 700;
  cursor: pointer;
}

.plan.featured button {
  background-color: #1572b6;
  color: #ffffff;
}`,
  },
  {
    number: 7,
    slug: 'product-card',
    title: 'Product Card',
    difficulty: 'Intermediate',
    description:
      'Build an e-commerce product card featuring a positioned category tag, clean product photography surface, price row, and Add to Cart action.',
    steps: [
      'Give .product-media position: relative so the .badge sits neatly in the top-left corner.',
      'Style the price row using display: flex with justify-content: space-between and align-items: center.',
      'Strike through .old-price with text-decoration: line-through.',
      'Add a hover lift and crisp border highlight on .product-card.',
    ],
    starterHtml: `<article class="product-card">
  <div class="product-media">
    <span class="badge">New</span>
    <div class="thumb">CSS Mechanical Keycaps</div>
  </div>
  <div class="product-body">
    <h3>Developer Keycap Set</h3>
    <p>PBT double-shot keycaps styled in classic CSS Blue and Dark Navy.</p>
    <div class="price-row">
      <div>
        <span class="price">$39</span>
        <span class="old-price">$54</span>
      </div>
      <button class="cart-btn">Add to Cart</button>
    </div>
  </div>
</article>`,
    starterCss: `body {
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

.product-card {
  max-width: 320px;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
}`,
    completedHtml: `<article class="product-card">
  <div class="product-media">
    <span class="badge">New</span>
    <div class="thumb">CSS Mechanical Keycaps</div>
  </div>
  <div class="product-body">
    <h3>Developer Keycap Set</h3>
    <p>PBT double-shot keycaps styled in classic CSS Blue and Dark Navy.</p>
    <div class="price-row">
      <div>
        <span class="price">$39</span>
        <span class="old-price">$54</span>
      </div>
      <button class="cart-btn">Add to Cart</button>
    </div>
  </div>
</article>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

.product-card {
  width: 100%;
  max-width: 320px;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 8px 22px rgba(16, 36, 58, 0.08);
}

.product-media {
  position: relative;
  height: 160px;
  background: linear-gradient(135deg, #10243a, #1572b6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 700;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: 6px;
  background-color: #e34f26;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
}

.product-body {
  padding: 20px;
}

.product-body h3 {
  margin: 0 0 8px;
  font-size: 18px;
  color: #10243a;
}

.product-body p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.5;
  color: #475569;
}

.price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 22px;
  font-weight: 800;
  color: #10243a;
}

.old-price {
  margin-left: 6px;
  font-size: 14px;
  color: #94a3b8;
  text-decoration: line-through;
}

.cart-btn {
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  background-color: #1572b6;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.cart-btn:hover {
  background-color: #10243a;
}`,
  },
  {
    number: 8,
    slug: 'landing-page',
    title: 'Landing Page',
    difficulty: 'Advanced',
    description:
      'Compose a complete responsive product landing page with a dark navy hero header, dual call-to-action buttons, and a 3-column feature grid.',
    steps: [
      'Style .hero with a deep navy surface (#10243A), generous vertical padding, and centered max-width typography.',
      'Use Flexbox on .cta-group to arrange primary and secondary hero buttons.',
      'Arrange the 3 .feature-item cards with CSS Grid and responsive auto-fit tracks.',
      'Use CSS custom properties in :root for brand colors.',
    ],
    starterHtml: `<div class="landing">
  <section class="hero">
    <h1>Master Modern CSS3 Layout</h1>
    <p>Design responsive interfaces, grids, and clean typography without guesswork.</p>
    <div class="cta-group">
      <a href="#start" class="btn-primary">Start Free</a>
      <a href="#curriculum" class="btn-secondary">View Curriculum</a>
    </div>
  </section>
  <section class="features">
    <div class="feature-item">
      <h3>Flexbox &amp; Grid</h3>
      <p>Build adaptable page shells cleanly.</p>
    </div>
    <div class="feature-item">
      <h3>Variables</h3>
      <p>Theme entire apps from :root tokens.</p>
    </div>
    <div class="feature-item">
      <h3>Accessibility</h3>
      <p>Ship high-contrast keyboard-ready UI.</p>
    </div>
  </section>
</div>`,
    starterCss: `body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.hero {
  background-color: #10243a;
  color: #ffffff;
  padding: 40px 24px;
  text-align: center;
}`,
    completedHtml: `<div class="landing">
  <section class="hero">
    <h1>Master Modern CSS3 Layout</h1>
    <p>Design responsive interfaces, grids, and clean typography without guesswork.</p>
    <div class="cta-group">
      <a href="#start" class="btn-primary">Start Free</a>
      <a href="#curriculum" class="btn-secondary">View Curriculum</a>
    </div>
  </section>
  <section class="features">
    <div class="feature-item">
      <h3>Flexbox &amp; Grid</h3>
      <p>Build adaptable page shells cleanly.</p>
    </div>
    <div class="feature-item">
      <h3>Variables</h3>
      <p>Theme entire apps from :root tokens.</p>
    </div>
    <div class="feature-item">
      <h3>Accessibility</h3>
      <p>Ship high-contrast keyboard-ready UI.</p>
    </div>
  </section>
</div>`,
    completedCss: `:root {
  --blue: #1572b6;
  --navy: #10243a;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  color: var(--navy);
}

.hero {
  background: linear-gradient(135deg, #10243a, #173657);
  color: #ffffff;
  padding: 48px 24px;
  text-align: center;
}

.hero h1 {
  margin: 0 0 12px;
  font-size: clamp(1.75rem, 4vw, 2.5rem);
}

.hero p {
  max-width: 540px;
  margin: 0 auto 24px;
  color: #cbd5e1;
  line-height: 1.6;
}

.cta-group {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.cta-group a {
  padding: 12px 22px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 700;
  font-size: 14px;
}

.btn-primary {
  background-color: var(--blue);
  color: #ffffff;
}

.btn-secondary {
  border: 1px solid #64748b;
  color: #ffffff;
}

.features {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 18px;
}

.feature-item {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}

.feature-item h3 {
  margin: 0 0 8px;
  color: var(--blue);
}

.feature-item p {
  margin: 0;
  font-size: 14px;
  color: #475569;
  line-height: 1.5;
}`,
  },
  {
    number: 9,
    slug: 'responsive-portfolio',
    title: 'Responsive Portfolio',
    difficulty: 'Advanced',
    description:
      'Create a responsive developer portfolio layout with an introduction header, asymmetric project grid, and clear hover states.',
    steps: [
      'Style the top intro banner with Flexbox so name and availability link align cleanly.',
      'Build .work-grid using CSS Grid with 2 columns on desktop and 1 column below 640px.',
      'Give .work-card.highlight a span-2 rule on desktop screens.',
      'Style project tech tags cleanly with subtle borders and neutral backgrounds.',
    ],
    starterHtml: `<div class="portfolio">
  <header class="intro">
    <div>
      <h1>Jordan Rivera</h1>
      <p>UI Engineer &amp; Design Systems Specialist</p>
    </div>
    <a href="#contact" class="hire-link">Available for Work</a>
  </header>
  <section class="work-grid">
    <article class="work-card highlight">
      <h3>Design Token Library</h3>
      <p>Cross-product CSS variable system supporting light and dark themes.</p>
    </article>
    <article class="work-card">
      <h3>Analytics Grid</h3>
      <p>Responsive CSS Grid dashboard cards with keyboard accessibility.</p>
    </article>
    <article class="work-card">
      <h3>Motion Kit</h3>
      <p>Reduced-motion aware button transitions and pure CSS tooltips.</p>
    </article>
  </section>
</div>`,
    starterCss: `body {
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  padding: 20px;
}

.intro {
  margin-bottom: 24px;
}`,
    completedHtml: `<div class="portfolio">
  <header class="intro">
    <div>
      <h1>Jordan Rivera</h1>
      <p>UI Engineer &amp; Design Systems Specialist</p>
    </div>
    <a href="#contact" class="hire-link">Available for Work</a>
  </header>
  <section class="work-grid">
    <article class="work-card highlight">
      <h3>Design Token Library</h3>
      <p>Cross-product CSS variable system supporting light and dark themes.</p>
    </article>
    <article class="work-card">
      <h3>Analytics Grid</h3>
      <p>Responsive CSS Grid dashboard cards with keyboard accessibility.</p>
    </article>
    <article class="work-card">
      <h3>Motion Kit</h3>
      <p>Reduced-motion aware button transitions and pure CSS tooltips.</p>
    </article>
  </section>
</div>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 24px;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  color: #10243a;
}

.portfolio {
  max-width: 880px;
  margin: 0 auto;
}

.intro {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 24px;
  margin-bottom: 20px;
}

.intro h1 {
  margin: 0 0 4px;
  font-size: 24px;
}

.intro p {
  margin: 0;
  color: #475569;
  font-size: 14px;
}

.hire-link {
  padding: 10px 18px;
  border-radius: 8px;
  background-color: #1572b6;
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.work-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 22px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.work-card:hover {
  border-color: #1572b6;
  transform: translateY(-2px);
}

.work-card.highlight {
  grid-column: span 2;
  background-color: #10243a;
  color: #ffffff;
  border-color: #10243a;
}

.work-card h3 {
  margin: 0 0 8px;
}

.work-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.88;
}

@media (max-width: 640px) {
  .work-grid {
    grid-template-columns: 1fr;
  }

  .work-card.highlight {
    grid-column: span 1;
  }
}`,
  },
  {
    number: 10,
    slug: 'modern-dashboard',
    title: 'Modern Dashboard',
    difficulty: 'Advanced',
    description:
      'Build a two-panel responsive student dashboard shell combining a sidebar navigation rail, top KPI metric grid, and a progress progress bar.',
    steps: [
      'Create a 2-column CSS Grid shell (200px 1fr) for .dash-shell that collapses to 1fr below 640px.',
      'Style the dark navy .dash-nav sidebar with clean active link states.',
      'Arrange the KPI cards in .kpi-row using repeat(auto-fit, minmax(140px, 1fr)).',
      'Build a crisp horizontal progress bar using nested .track and .fill divs.',
    ],
    starterHtml: `<div class="dash-shell">
  <aside class="dash-nav">
    <div class="logo">CSS Portal</div>
    <a href="#overview" class="active">Overview</a>
    <a href="#modules">Modules</a>
    <a href="#certs">Certificates</a>
  </aside>
  <main class="dash-main">
    <h2>Student Progress</h2>
    <div class="kpi-row">
      <div class="kpi"><strong>55</strong><span>Lessons</span></div>
      <div class="kpi"><strong>10</strong><span>Projects</span></div>
      <div class="kpi"><strong>92%</strong><span>Quiz Avg</span></div>
    </div>
    <div class="progress-panel">
      <div class="progress-label">Course Completion: 76%</div>
      <div class="track"><div class="fill"></div></div>
    </div>
  </main>
</div>`,
    starterCss: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
}

.dash-shell {
  min-height: 360px;
}

.dash-nav {
  background-color: #10243a;
  color: #ffffff;
  padding: 20px;
}`,
    completedHtml: `<div class="dash-shell">
  <aside class="dash-nav">
    <div class="logo">CSS Portal</div>
    <a href="#overview" class="active">Overview</a>
    <a href="#modules">Modules</a>
    <a href="#certs">Certificates</a>
  </aside>
  <main class="dash-main">
    <h2>Student Progress</h2>
    <div class="kpi-row">
      <div class="kpi"><strong>55</strong><span>Lessons</span></div>
      <div class="kpi"><strong>10</strong><span>Projects</span></div>
      <div class="kpi"><strong>92%</strong><span>Quiz Avg</span></div>
    </div>
    <div class="progress-panel">
      <div class="progress-label">Course Completion: 76%</div>
      <div class="track"><div class="fill"></div></div>
    </div>
  </main>
</div>`,
    completedCss: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f6fa;
  color: #10243a;
}

.dash-shell {
  display: grid;
  grid-template-columns: 200px 1fr;
  min-height: 360px;
}

.dash-nav {
  background-color: #10243a;
  color: #ffffff;
  padding: 22px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.logo {
  font-weight: 800;
  font-size: 16px;
  margin-bottom: 12px;
  padding-left: 10px;
}

.dash-nav a {
  color: #cbd5e1;
  text-decoration: none;
  padding: 9px 12px;
  border-radius: 8px;
  font-size: 14px;
}

.dash-nav a.active {
  background-color: #1572b6;
  color: #ffffff;
  font-weight: 600;
}

.dash-main {
  padding: 24px;
}

.dash-main h2 {
  margin: 0 0 18px;
  font-size: 20px;
}

.kpi-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 14px;
  margin-bottom: 20px;
}

.kpi {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi strong {
  font-size: 24px;
  color: #1572b6;
}

.kpi span {
  font-size: 12px;
  color: #64748b;
}

.progress-panel {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 18px;
}

.progress-label {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 10px;
}

.track {
  width: 100%;
  height: 12px;
  border-radius: 999px;
  background-color: #e2e8f0;
  overflow: hidden;
}

.fill {
  width: 76%;
  height: 100%;
  background-color: #19c37d;
}

@media (max-width: 640px) {
  .dash-shell {
    grid-template-columns: 1fr;
  }
}`,
  },
];

export const CSS_PROJECTS_BY_SLUG: Record<string, CssProject> = Object.fromEntries(
  CSS_PROJECTS.map((p) => [p.slug, p])
);

export function getCssProjectBySlug(slug?: string): CssProject | undefined {
  if (!slug) return undefined;
  return CSS_PROJECTS_BY_SLUG[slug];
}
