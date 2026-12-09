(function () {
  var resolveCartReady;
  var rejectCartReady;
  window.EVORA_API.cartReady = new Promise(function (resolve, reject) {
    resolveCartReady = resolve;
    rejectCartReady = reject;
  });
  window.EVORA_API.cartReady.catch(function () { /* product page handles failure */ });

  // ---------- Site Content (Changes tab) ----------
// ---------- i18n (Language translations) ----------
  var I18N = {
    en: {
      "nav.search": "Search",
      "nav.account": "Account",
      "nav.cart": "Cart",
      "dropdown.settings": "Settings",
      "dropdown.language": "Language",
      "dropdown.theme": "Theme",
      "dropdown.currency": "Currency",
      "dropdown.my_account": "My Account",
      "lang.en": "English",
      "lang.ur": "اردو",
      "theme.light": "Light",
      "theme.dark": "Dark",
      "currency.pkr": "PKR (Rs.)",
      "currency.usd": "USD ($)",
      "carousel.shop_now": "Shop Now",
      "search.placeholder": "Search for Olive Drape Co-Ord Set...",
      "category.popular_items": "Popular <em>Items</em>",
      "category.view_all": "View All &rarr;",
      "category.men": "Men",
      "category.women": "Women",
      "category.unisex": "Unisex",
      "story.eyebrow": "Our Story",
      "story.title": "Crafted to Wear,<br><em>Built to Last</em>",
      "story.desc": "Evora is a modern clothing label for everyday wear. We design clean, well-fitted pieces using quality fabrics &mdash; made to be layered, lived in, and loved across seasons.",
      "story.point1": "Thoughtfully sourced, breathable fabrics",
      "story.point2": "Fits perfected on real bodies, not mannequins",
      "story.point3": "Small-batch production, less waste",
      "story.read_our_story": "Read Our Story",
      "story.shop_collection": "Shop the Collection",
      "values.eyebrow": "What We Stand For",
      "values.title": "Our Values",
      "values.design.title": "Quiet design, honest fabrics",
      "values.design.desc": "We strip away the noise. Every seam, every fibre is chosen for how it feels after a full day — not how it looks on a hanger.",
      "values.fit.title": "Fit perfected on real bodies",
      "values.fit.desc": "Our patterns are tested on people who move, sit, stretch, and live in them. No mannequin shortcuts.",
      "values.waste.title": "Small batches, less waste",
      "values.waste.desc": "We produce in controlled runs. What does not sell does not end up in landfill.",
      "journey.eyebrow": "Our Journey",
      "journey.title": "From a single sketchbook to a growing label",
      "journey.2019": "2019",
      "journey.2019.desc": "Founded in a Karachi apartment. First collection: 12 pieces, hand-cut.",
      "journey.2021": "2021",
      "journey.2021.desc": "First retail pop-up. 500+ customers in three days.",
      "journey.2023": "2023",
      "journey.2023.desc": "Launched womenswear and unisex lines. Team grows to eight.",
      "journey.2025": "2025",
      "journey.2025.desc": "New studio space. In-house sampling and quality lab.",
      "journey.today": "Today",
      "journey.today.desc": "Serving customers across Pakistan. Still designing for everyday life.",
      "blog.eyebrow": "From The Studio",
      "blog.title": "Latest Notes & Stories",
      "blog.read_more": "Read more &rarr;",
      "footer.tagline": "Modern clothing, made for everyday life.",
      "footer.contact": "Contact us",
      "footer.phone": "0334-3745379",
      "footer.studio": "Studio — Karachi, Pakistan",
      "footer.follow": "Follow us",
      "footer.help": "Help",
      "footer.support": "Contact Support",
      "footer.locations": "Our Locations",
      "footer.blogs": "Blogs",
      "footer.bank": "Bank Discounts",
      "footer.powered": "POWERED BY",
      "footer.privacy": "PRIVACY POLICY",
      "footer.faqs": "FAQS",
      "cart.title": "Your Cart",
      "cart.empty": "Your bag is empty",
      "cart.shop_now": "Shop Now",
      "cart.add_more": "Add more items",
      "cart.popular_with_order": "Popular with your order",
      "cart.subtotal": "Subtotal",
      "cart.gst": "GST (18%)",
      "cart.delivery": "Delivery",
      "cart.total": "Total",
      "cart.checkout": "Proceed to Checkout",
      "cart.upsell.free_delivery": "Add Rs. 2,000 more for free delivery",
      "cart.upsell.spend": "Spend Rs. {amount} more for free delivery",
      "checkout.title": "Checkout",
      "checkout.email": "Email",
      "checkout.phone": "Phone",
      "checkout.address": "Delivery Address",
      "checkout.city": "City",
      "checkout.notes": "Order Notes (optional)",
      "checkout.place_order": "Place Order",
      "checkout.order_summary": "Order Summary",
      "checkout.subtotal": "Subtotal",
      "checkout.gst": "GST (18%)",
      "checkout.delivery": "Delivery",
      "checkout.total": "Total",
      "checkout.pay_on_delivery": "Pay on Delivery",
      "contact.title": "Contact Us",
      "contact.name": "Name",
      "contact.email": "Email",
      "contact.subject": "Subject",
      "contact.message": "Message",
      "contact.fullName": "Full Name",
      "contact.emailAddress": "Email Address",
      "contact.phoneNum": "Phone Number",
      "contact.subDefault": "Select a topic...",
      "contact.subOrder": "Order Question",
      "contact.subComplaint": "Submit a Complaint",
      "contact.subFeedback": "Feedback",
      "contact.subWholesale": "Partnership / Wholesale",
      "contact.formHeading": "Send Us a Message",
      "contact.formDesc": "Fill out the form and our team will respond within 24 hours.",
      "contact.sendBtn": "Send Message",
      "contact.successMsg": "Thanks! Your message has been received — we'll be in touch soon.",
      "contact.fullNamePlaceholder": "Your name",
      "contact.emailPlaceholder": "you@example.com",
      "contact.phonePlaceholder": "03XX-XXXXXXX",
      "contact.msgPlaceholder": "Tell us what's on your mind...",
      "contact.callUsHeading": "Call Us",
      "contact.callUsDesc": "Mon–Sat, 10 AM – 8 PM",
      "contact.emailUsHeading": "Email Us",
      "contact.emailUsDesc": "We reply within 24 hours.",
      "contact.visitHeading": "Visit Our Studio",
      "contact.visitDesc": "By appointment only — drop us a note first.",
      "contact.hoursHeading": "Support Hours",
      "contact.hoursDesc": "10:00 AM – 8:00 PM, Monday through Saturday",
      "contact.send": "Send Message",
      "contact.success": "Thanks! We'll get back to you soon.",
      "contact.error": "Something went wrong. Please try again.",
      "about.eyebrow": "About Us",
      "about.title": "Evora — Crafted to Wear, Built to Last",
      "about.desc": "From a single sketchbook to a wardrobe staple across the country — here's the story behind Evora.",
      "about.whoHeading": "Who We Are",
      "about.whoSub": "Quiet design, honest fabrics",
      "about.whoDesc": "Evora is a modern clothing label built on the idea that everyday wear should feel as good as it looks. Every piece is designed in-house, cut from quality fabrics, and finished with the kind of details that hold up to real life — wash after wash, season after season.",
      "about.whoCta": "Shop the Collection",
      "about.valuesHeading": "What We Stand For",
      "about.valuesSub": "Our Values",
      "about.val1Title": "Quality Fabrics",
      "about.val1Desc": "Hand-picked cottons, linens and fleeces — sourced for feel, not just for looks.",
      "about.val2Title": "Honest Pricing",
      "about.val2Desc": "No middlemen, no markups. You pay for the cut, the fabric, and the work — not the label.",
      "about.val3Title": "Made to Last",
      "about.val3Desc": "Timeless fits, sturdy stitching, and washes that keep their shape — designed to be worn for years.",
      "about.journeyHeading": "Our Journey",
      "about.journeySub": "From Sketchbook to Streetwear",
      "about.step1Year": "2019",
      "about.step1Title": "The First Capsule",
      "about.step1Desc": "Evora started as a six-piece capsule — tees and a shirt, designed at a kitchen table and stitched in small batches.",
      "about.step2Year": "2021",
      "about.step2Title": "Our Studio Opens",
      "about.step2Desc": "Demand grew fast enough to open a small Karachi studio — a fitting room, a fabric wall, and a growing team.",
      "about.step3Year": "2023",
      "about.step3Title": "Shop Goes Online",
      "about.step3Desc": "We took the collection online so anyone, anywhere, could build their everyday wardrobe with Evora.",
      "about.step4Year": "2025",
      "about.step4Title": "Unisex & Core Staples",
      "about.step4Desc": "From relaxed unisex staples to refined core pieces, we expanded the line without losing the clean Evora feel.",
      "about.step5Year": "Today",
      "about.step5Title": "Still Designing, Still Stitching",
      "about.step5Desc": "Same studio, same standards — just more styles, more sizes, and more reasons to open your wardrobe.",
      "about.blogHeading": "From The Studio",
      "about.blogSub": "Latest Notes & Stories",
      "about.blog1Title": "What Makes a Great Everyday Tee",
      "about.blog1Desc": "How we picked the cotton, weight, and fit for our raglan star tee.",
      "about.blog2Title": "Behind Our Embroidery",
      "about.blog2Desc": "The stitch work, the trim, and why our embroidered pieces have been a top seller since day one.",
      "about.blog3Title": "How We Ship Across Pakistan",
      "about.blog3Desc": "A peek into our studio-to-door delivery and exchange process.",
      "cookie.desc": "We use cookies to remember your cart, account, and preferences. By accepting, you agree to our use of essential and preference cookies.",
      "cookie.accept": "Accept All",
      "cookie.reject": "Reject All",
      "cookie.customize": "Customize",
      "cookie.preferences": "Cookie Preferences",
      "cookie.essential": "Essential",
      "cookie.essential.desc": "Required for the site to function",
      "cookie.preferences_cat": "Preferences",
      "cookie.preferences_cat.desc": "Remember your language, theme, and currency settings",
      "cookie.cart": "Cart & Account",
      "cookie.cart.desc": "Remember your shopping cart and account session",
      "cookie.save": "Save Preferences",
      "float.search": "Search the shop",
      "float.top": "Back to top",
      "product.add_to_cart": "Add to cart",
      "product.decrease": "Decrease quantity",
      "product.increase": "Increase quantity",
      "order.success": "Order Placed!",
      "order.thank_you": "Thank you for your order.",
      "order.number": "Order Number",
      "order.email_sent": "A confirmation has been sent to your email.",
      "order.continue_shopping": "Continue Shopping"
    },
    ur: {
      "nav.search": "تلاش",
      "nav.account": "اکاؤنٹ",
      "nav.cart": "کارٹ",
      "dropdown.settings": "ترتیبات",
      "dropdown.language": "زبان",
      "dropdown.theme": "تھیم",
      "dropdown.currency": "کرنسی",
      "dropdown.my_account": "میرا اکاؤنٹ",
      "lang.en": "English",
      "lang.ur": "اردو",
      "theme.light": "ہلکا",
      "theme.dark": "گہرا",
      "currency.pkr": "پیکے آر (روپے)",
      "currency.usd": "یو ایس ڈی ($)",
      "carousel.shop_now": "اب خریداری کریں",
      "search.placeholder": "اولو ڈریپ کو-آرڈ سیٹ تلاش کریں...",
      "category.popular_items": "مشہور <em>آئٹمز</em>",
      "category.view_all": "سب دیکھیں &rarr;",
      "category.men": "مرد",
      "category.women": "خواتین",
      "category.unisex": "یونیسکس",
      "story.eyebrow": "ہماری کہانی",
      "story.title": "پہنے کے لیے بنایا گیا،<br><em>دائمی بنایا گیا</em>",
      "story.desc": "ایوورا روزانہ پہننے کے لیے ایک مآڈرن کپڑے کا برانڈ ہے۔ ہم صاف، اچھی فٹنگ والے تکڑے ڈیزائن کرتے ہیں جو معیاری کپڑے سے بنے ہوتے ہیں — لیمب، جیے، اور موسمان کے ذریعے پیار کیے جانے کے لیے بنائے گئے۔",
      "story.point1": "سوچ سمجھ کر منتخب کردہ، سانس لینے والے کپڑے",
      "story.point2": "فیٹر پتلے، نه مانکین",
      "story.point3": "چھوٹے بیچز، کم بربادی",
      "story.read_our_story": "ہماری کہانی پڑھیں",
      "story.shop_collection": "کالکشن خریدیں",
      "values.eyebrow": "ہم کیا کھڑے ہیں",
      "values.title": "ہماری اقدار",
      "values.design.title": "خاموش ڈیزائن، سچے کپڑے",
      "values.design.desc": "ہم شور الاگ کرتے ہیں۔ ہر سلائی، ہر ریشہ اس لیے چنا جاتا ہے کہ یہ پورے دن کے بعد کیسے محسوس ہوتا ہے — نه اس لیے کہ یہ ہینجر پر کیسا لگتا ہے۔",
      "values.fit.title": "حقیقی جسموں پر مکمل فٹ",
      "values.fit.desc": "ہمارے پٹرن ایسے لوگوں پر آزمائے جاتے ہیں جو حرکت کرتے ہیں، بیٹھتے ہیں، کھینچتے ہیں، اور ان میں جیتے ہیں۔ کوئی مانکین شارٹ کٹ نہیں۔",
      "values.waste.title": "چھوٹے بیچز، کم بربادی",
      "values.waste.desc": "ہم کنٹرولڈ رن میں پیداوار کرتے ہیں۔ جو نہیں بکتا وہ لینڈ فل نہیں جاتا۔",
      "journey.eyebrow": "ہماری یاترا",
      "journey.title": "ایک سنگل اسکیچ بک سے بڑھتے ہوئے برانڈ تک",
      "journey.2019": "2019",
      "journey.2019.desc": "کراچی کے ایک ایپارٹمنٹ میں قیم ہوئی۔ پہلی کلکشن: 12 ٹکڑے، ہاتھ سے کٹے ہوئے۔",
      "journey.2021": "2021",
      "journey.2021.desc": "پہلی رٹیل پپ اپ۔ تین دن میں 500+ گاہک۔",
      "journey.2023": "2023",
      "journey.2023.desc": "خواتین اور یونیسکس لائنز لانچ کیں۔ ٹیم آٹھ ممبرز تک بڑھی۔",
      "journey.2025": "2025",
      "journey.2025.desc": "نیا اسٹوڈيو جگہ۔ ان-ہاؤس سمپلنگ اور کوالٹی لب۔",
      "journey.today": "آج",
      "journey.today.desc": "پاکستان بھر میں گاہکوں کی خدمت۔ اب بھی روزانہ زندگی کے لیے ڈیزائن کر رہے ہیں۔",
      "blog.eyebrow": "اسٹوڈيو سے",
      "blog.title": "تازہ ترین نوٹس اور کہانیاں",
      "blog.read_more": "مزید پڑھیں &rarr;",
      "footer.tagline": "مآڈرن کپڑے، روزانہ زندگی کے لیے بنائے گئے۔",
      "footer.contact": "رابطہ کریں",
      "footer.phone": "0334-3745379",
      "footer.studio": "اسٹوڈيو — کراچی، پاکستان",
      "footer.follow": "ہمیں فالو کریں",
      "footer.help": "مدد",
      "footer.support": "رابطہ سپورٹ",
      "footer.locations": "ہمارے مقامات",
      "footer.blogs": "بلاگز",
      "footer.bank": "بینک ڈسکاؤنٹس",
      "footer.powered": "پاورڈ بائی",
      "footer.privacy": "پرائیوی پالسی",
      "footer.faqs": "اکثر پوچھے جانے والے سوالات",
      "cart.title": "آپ کا کارٹ",
      "cart.empty": "آپ کا بیگ خالی ہے",
      "cart.shop_now": "اب خریداری کریں",
      "cart.add_more": "مزید آئٹمز شامل کریں",
      "cart.popular_with_order": "آپ کے آرڈر کے ساتھ مقبول",
      "cart.subtotal": "سب ٹوٹل",
      "cart.gst": "جی ایس ٹی (18%)",
      "cart.delivery": "ڈیلیوری",
      "cart.total": "کل",
      "cart.checkout": "چیک آؤٹ پر جائیں",
      "cart.upsell.free_delivery": "مفت ڈیلیوری کے لیے 2،000 روپے اور شامل کریں",
      "cart.upsell.spend": "مفت ڈیلیوری کے لیے {amount} روپے اور خرچ کریں",
      "checkout.title": "چیک آؤٹ",
      "checkout.email": "ای میل",
      "checkout.phone": "فون",
      "checkout.address": "ڈیلیوری کا پتہ",
      "checkout.city": "شہر",
      "checkout.notes": "آرڈر نوٹس (اختیاری)",
      "checkout.place_order": "آرڈر دیں",
      "checkout.order_summary": "آرڈر خلاصہ",
      "checkout.subtotal": "سب ٹوٹل",
      "checkout.gst": "جی ایس ٹی (18%)",
      "checkout.delivery": "ڈیلیوری",
      "checkout.total": "کل",
      "checkout.pay_on_delivery": "ڈیلیوری پر ادائیگی",
      "contact.title": "ہم سے رابطہ کریں",
      "contact.name": "نام",
      "contact.email": "ای میل",
      "contact.subject": "موضوع",
      "contact.message": "پیغام",
      "contact.send": "پیغام بھیجیں",
      "contact.success": "شکریہ! ہم جلد واپس رابطہ کریں گے۔",
      "contact.error": "کچھ غلط ہو گیا۔ براہ کرم دوبارہ کوشش کریں۔",
      "about.eyebrow": "ہمارے بارے میں",
      "about.title": "ایوورا — پہنے کے لیے بنایا گیا، دائمی بنایا گیا",
      "cookie.desc": "ہم آپ کی کارٹ، اکاؤنٹ، اور ترجیحات یاد رکھنے کے لیے ککیز استعمال کرتے ہیں۔ قبول کرنے پر، آپ ضروری اور ترجیحی ککیز کے استعمال سے اتفاق کرتے ہیں۔",
      "cookie.accept": "سب قبول کریں",
      "cookie.reject": "سب رد کریں",
      "cookie.customize": "حسب مرضی بنائیں",
      "cookie.preferences": "ککی ترجیحات",
      "cookie.essential": "ضروری",
      "cookie.essential.desc": "سائٹ کے کام کرنے کے لیے ضروری",
      "cookie.preferences_cat": "ترجیحات",
      "cookie.preferences_cat.desc": "آپ کی زبان، تھیم، اور کرنسی کی ترجیحات یاد رکھیں",
      "cookie.cart": "کارٹ اور اکاؤنٹ",
      "cookie.cart.desc": "آپ کی شاپنگ کارٹ اور اکاؤنٹ سیشن یاد رکھیں",
      "cookie.save": "ترجیحات محفوظ کریں",
      "float.search": "دکان تلاش کریں",
      "float.top": "واپس اوپر جائیں",
      "product.add_to_cart": "کارٹ میں شامل کریں",
      "product.decrease": "مقدار کم کریں",
      "product.increase": "مقدار بڑھائیں",
      "order.success": "آرڈر مقرر!",
      "order.thank_you": "آپ کے آرڈر کا شکریہ۔",
      "order.number": "آرڈر نمبر",
      "order.email_sent": "توثیق آپ کے ای میل پر بھیجی گئی ہے۔",
      "order.continue_shopping": "خریداری جاری رکھیں"
    }
  };

  function t(key) {
    var lang = document.documentElement.getAttribute("lang") || "en";
    var dict = I18N[lang] || I18N.en;
    return dict[key] || key;
  }

  // Apply translations using the i18n loader (fetches JSON files)
  function applyTranslations() {
    if (window.I18N_LOADER && window.I18N_LOADER.applyTranslations) {
      window.I18N_LOADER.applyTranslations();
    }
  }  // Load and render dynamic site content from the public API
  async function loadSiteContent() {
    try {
      var result = await fetch('/api/site-content/public');
      if (!result.ok) throw new Error('Failed to load site content');
      var rows = await result.json();

      // Build lookup by key
      var content = {};
      rows.forEach(function (row) { content[row.key] = row.data; });

      // Render carousel
      var carouselData = content['carousel'] || [];
      if (Array.isArray(carouselData) && carouselData.length > 0) {
        var carouselTrack = document.getElementById('carouselTrack');
        var carouselDots = document.getElementById('carouselDots');
        if (carouselTrack && carouselDots) {
          carouselTrack.innerHTML = '';
          carouselDots.innerHTML = '';
          // Per-slide button label, customised to the image
          var shopBtn = document.getElementById('carouselShopBtn');
          carouselData.forEach(function (slide, i) {
            var slideDiv = document.createElement('div');
            slideDiv.className = 'carousel-slide';
            if (i === 0) slideDiv.classList.add('active');
            slideDiv.setAttribute('data-slide', i);
            slideDiv.setAttribute('data-btnlabel', slide.buttonLabel || 'Shop Now');
            var slideContent = '';
            if (slide.badge) {
              slideContent += '<div class="carousel-badge">' + slide.badge + '</div>';
            }
            slideContent +=
              '<div class="carousel-img">' +
                '<img src="' + (slide.image || '') + '" alt="' + (slide.title || 'Deal') + '" loading="lazy">' +
              '</div>';
            slideDiv.innerHTML = slideContent;
            carouselTrack.appendChild(slideDiv);
            if (i === 0 && shopBtn) shopBtn.textContent = slide.buttonLabel || 'Shop Now';

            var dot = document.createElement('button');
            dot.type = 'button';
            dot.setAttribute('aria-label', 'Go to deal ' + (i + 1));
            dot.classList.add('carousel-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', function () { goToSlide(i); });
            carouselDots.appendChild(dot);
          });
        }
      }

      // Render footer
      var footerData = content['footer'] || {};
      if (Object.keys(footerData).length > 0) {
        renderFooterFromData(footerData);
      }

      // Render our-story on product/about pages
      var storyData = content['our-story'] || {};
      if (Object.keys(storyData).length > 0 && elsStory) {
        renderStoryFromData(storyData);
      }
    } catch (err) {
      console.error('Failed to load site content:', err);
    }
  }

  function renderFooterFromData(footer) {
    // Tagline
    var taglineEl = document.querySelector('.footer-tagline');
    if (taglineEl && footer.tagline) taglineEl.textContent = footer.tagline;

    // Contact
    var contactLinks = document.querySelectorAll('.footer-contact-line a');
    if (contactLinks[0] && footer.phone) {
      contactLinks[0].textContent = footer.phone;
      contactLinks[0].href = 'tel:' + (footer.phoneHref || footer.phone || '');
    }
    if (contactLinks[1] && footer.address) {
      contactLinks[1].textContent = footer.address;
    }

    // Social links
    var fbLink = document.querySelector('.footer-social-link[aria-label="Facebook"]');
    var igLink = document.querySelector('.footer-social-link[aria-label="Instagram"]');
    if (fbLink && footer.facebookHref) fbLink.href = footer.facebookHref;
    if (igLink && footer.instagramHref) igLink.href = footer.instagramHref;

    // Help links
    var helpLinks = document.querySelectorAll('.footer-link');
    var helpData = footer.helpLinks || [];
    helpLinks.forEach(function (link, i) {
      if (helpData[i]) {
        link.textContent = helpData[i].label || link.textContent;
        link.href = helpData[i].href || link.href;
      }
    });

    // Powered text
    var poweredEl = document.querySelector('.footer-powered a');
    if (poweredEl && footer.poweredText) {
      poweredEl.textContent = footer.poweredText;
    }
    if (poweredEl && footer.poweredHref) poweredEl.href = footer.poweredHref;

    // Footer bottom links
    var bottomLinks = document.querySelectorAll('.footer-bottom-link');
    var bottomData = footer.bottomLinks || [];
    bottomLinks.forEach(function (link, i) {
      if (bottomData[i]) {
        link.textContent = bottomData[i].label || link.textContent;
        link.href = bottomData[i].href || link.href;
      }
    });
  }

  function renderStoryFromData(story) {
    // Create story section if it doesn't exist on the page
    var existing = document.querySelector('.our-story-section');
    if (existing) {
      // Update existing content
      var eyebrow = existing.querySelector('.story-eyebrow');
      var title = existing.querySelector('.story-title');
      if (eyebrow && story.eyebrow) eyebrow.textContent = story.eyebrow;
      if (title && story.title) title.textContent = story.title;
    } else {
      // Insert story section before the footer
      var storySection = document.createElement('section');
      storySection.className = 'our-story-section';
      storySection.innerHTML =
        '<div class="section-head"><h2>' + (story.title || 'Our Story') + '</h2></div>' +
        '<p class="story-eyebrow">' + (story.eyebrow || '') + '</p>' +
        '<p>' + (story.description || '') + '</p>' +
        '<div class="story-buttons">';
      if (story.buttons && story.buttons.length > 0) {
        story.buttons.forEach(function (btn, i) {
          storySection.innerHTML += '<a href="' + (btn.href || '') + '" class="btn btn-primary">' + (btn.label || 'Learn More') + '</a>';
        });
      }
      storySection.innerHTML += '</div>';
      var footer = document.querySelector('footer');
      if (footer) footer.parentNode.insertBefore(storySection, footer);
    }
  }

  function goToSlide(index) {
    var slides = document.querySelectorAll('.carousel-slide');
    var dots = document.querySelectorAll('.carousel-dot');
    if (slides.length === 0) return;
    var i = (index + slides.length) % slides.length;
    slides.forEach(function (s) { s.classList.remove('active'); });
    dots.forEach(function (d) { d.classList.remove('active'); });
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    // Update the per-slide button label to match the active slide
    var shopBtn = document.getElementById('carouselShopBtn');
    if (shopBtn) shopBtn.textContent = slides[i].getAttribute('data-btnlabel') || 'Shop Now';
  }

  // Expose goToSlide globally for inline handlers
  window.goToSlide = goToSlide;

  // Initialize after DOM content loaded
  document.addEventListener('DOMContentLoaded', function () {
    loadSiteContent();
  var orderingReady = false;
  var orderControls = '#cartBtn, #placeOrderBtn, .add-btn, .qty-btn, .cp-plus, .cp-minus, .cli-qty-btn, .cp-upsell-add';
  function lockOrdering(locked) {
    document.querySelectorAll(orderControls).forEach(function (button) { button.disabled = locked; });
    document.querySelectorAll('.cp-checkout-btn').forEach(function (link) {
      link.setAttribute('aria-disabled', String(locked));
    });
  }
  lockOrdering(true);
  document.querySelectorAll('[data-products]').forEach(function (grid) {
    grid.textContent = 'Loading products…';
    grid.setAttribute('aria-busy', 'true');
  });
  document.addEventListener('click', function (e) {
    if (!orderingReady && e.target.closest(orderControls + ', .cp-checkout-btn, #cartFloatBar')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  document.addEventListener('submit', function (e) {
    if (!orderingReady && e.target.id === 'checkoutForm') {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);

  // ---------- Motion preference ----------
  // If the visitor has asked their OS for reduced motion, we skip carousel
  // autoplay and jump instantly instead of smooth-scrolling — animated,
  // self-advancing content can trigger motion sickness.
  var REDUCED_MOTION = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  function scrollBehavior() {
    return REDUCED_MOTION ? 'auto' : 'smooth';
  }

  // ---------- Product cards rendered from the live API catalogue ----------
  // Only called after catalogReady. Grids opt in with:
  //   data-products="all"             -> the whole catalogue
  //   data-products="slug-a,slug-b"   -> just those products, in that order
  function catalogItems() {
    return window.EVORA_CATALOG.items.filter(function (p) { return p.available !== false; });
  }

  function catalogItemBySlug(slug) {
    var items = catalogItems();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === slug) return items[i];
    }
    return null;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function priceGroupHtml(p) {
    var original = Number(p.originalPrice);
    var discounted = Number.isFinite(original) && original > Number(p.price);
    var currency = window.EVORA_API && window.EVORA_API.currency || 'PKR';
    var money = function (n) {
      var amount = Number(n);
      if (currency === 'USD') {
        amount = (amount / 280).toFixed(2);
      }
      return currency + ' ' + amount.toLocaleString('en-US');
    };
    return '<span class="price-group">' +
      '<span class="price">' + money(p.price) + '</span>' +
      (discounted ? '<span class="price-original">' + money(original) + '</span>' : '') +
      '</span>';
  }

  function productCardHtml(p) {
    return '<a href="product.html?slug=' + encodeURIComponent(p.id) + '" class="menu-card-link">' +
        '<div class="menu-card" data-product-id="' + escapeHtml(p.id) + '" data-category="' + escapeHtml(p.category) + '">' +
          '<div class="menu-img">' +
            '<img class="menu-emoji menu-img-front" loading="lazy" decoding="async" src="' +
              escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '">' +
            '<img class="menu-emoji menu-img-back" loading="lazy" decoding="async" aria-hidden="true" alt="" src="' +
              escapeHtml(p.hoverImage || p.image) + '">' +
          '</div>' +
          '<div class="menu-info">' +
            '<h3 class="menu-title">' + escapeHtml(p.name) + '</h3>' +
            '<div class="menu-bottom">' +
              priceGroupHtml(p) +
              '<button class="add-btn" aria-label="Add to cart">+</button>' +
              '<div class="qty-control" style="display:none;">' +
                '<button class="qty-btn qty-minus" type="button" aria-label="Decrease quantity">&minus;</button>' +
                '<span class="qty-value">1</span>' +
                '<button class="qty-btn qty-plus" type="button" aria-label="Increase quantity">&plus;</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</a>';
  }

  function renderProductGrids() {
  Array.prototype.forEach.call(
    document.querySelectorAll('[data-products]'),
    function (grid) {
      var spec = grid.getAttribute('data-products');
      var items;
      if (spec === 'all') {
        items = catalogItems().filter(function (p) { return p.available !== false; });
      } else {
        items = spec.split(',')
          .map(function (slug) { return catalogItemBySlug(slug.trim()); })
          .filter(Boolean);
      }
      var category = grid.getAttribute('data-product-category');
      if (category) {
        items = items.filter(function (p) { return p.category === category; });
        catalogItems().forEach(function (p) {
          if (items.length < 4 && p.category === category && !items.some(function (item) { return item.id === p.id; })) items.push(p);
        });
      }
      grid.innerHTML = items.map(productCardHtml).join('');
      grid.setAttribute('aria-busy', 'false');
    }
  );
  }

  // ---------- Categories slide-in panel ----------
  var categoriesBtn = document.getElementById('categoriesBtn');
  var categoriesPanel = document.getElementById('categoriesPanel');
  var categoriesPanelOverlay = document.getElementById('categoriesPanelOverlay');
  var categoriesPanelList = document.getElementById('categoriesPanelList');

  function openCategoriesPanel() {
    if (!categoriesPanel) return;
    categoriesPanel.classList.add('open');
    categoriesPanel.setAttribute('aria-hidden', 'false');
    if (categoriesPanelOverlay) categoriesPanelOverlay.classList.add('open');
    if (categoriesBtn) categoriesBtn.setAttribute('aria-expanded', 'true');
  }

  function closeCategoriesPanel() {
    if (!categoriesPanel) return;
    categoriesPanel.classList.remove('open');
    categoriesPanel.setAttribute('aria-hidden', 'true');
    if (categoriesPanelOverlay) categoriesPanelOverlay.classList.remove('open');
    if (categoriesBtn) categoriesBtn.setAttribute('aria-expanded', 'false');
  }

  // Populate from the live catalogue, independently of the homepage bar.
  function renderCategories() {
  if (categoriesPanelList) {
    var categories = window.EVORA_CATALOG.categories;
    var panelLinks = [{ id: 'all', label: 'All Products' }].concat(categories);
    panelLinks.forEach(function (cat) {
      var item = document.createElement('a');
      item.href = 'menu.html?filter=' + encodeURIComponent(cat.id);
      item.className = 'categories-panel-link';
      item.textContent = cat.label;
      item.setAttribute('data-category', cat.id);
      categoriesPanelList.appendChild(item);
    });
    // Help & Support link (was the complaint pill in the navbar)
    var helpLink = document.createElement('a');
    helpLink.href = 'contact.html';
    helpLink.className = 'categories-panel-link';
    helpLink.textContent = 'Help & Support';
    helpLink.style.marginTop = '8px';
    helpLink.style.borderTop = 'none';
    helpLink.style.paddingTop = '16px';
    categoriesPanelList.appendChild(helpLink);
  }
  }

  if (categoriesBtn) {
    categoriesBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      if (categoriesPanel && categoriesPanel.classList.contains('open')) {
        closeCategoriesPanel();
      } else {
        openCategoriesPanel();
      }
    });
  }
  if (categoriesPanelOverlay) categoriesPanelOverlay.addEventListener('click', closeCategoriesPanel);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCategoriesPanel();
  });

  // ---------- Account button (top of the side panel) ----------
  // Links to account.html (Google + email/password sign-in, Orders tab). Built
  // here so it appears on every page that has the panel, independently of the
  // catalogue load. The signed-in label is best-effort from the Supabase
  // session in localStorage — no network call and no supabase-js needed here.
  function readAccountEmail() {
    var ls = window.localStorage;
    for (var i = 0; i < ls.length; i++) {
      var key = ls.key(i);
      if (!/^sb-.*-auth-token$/.test(key)) continue;
      var raw = ls.getItem(key);
      if (!raw) continue;
      var sess = null;
      try { sess = JSON.parse(raw); }
      catch (e) {
        try { sess = JSON.parse(decodeURIComponent(escape(window.atob(raw)))); } catch (e2) { sess = null; }
      }
      var user = sess && (sess.user || (sess.currentSession && sess.currentSession.user));
      if (user && user.email) return String(user.email);
    }
    return '';
  }

  function renderAccountButton() {
    var scroll = document.getElementById('categoriesPanelScroll');
    if (!scroll || document.getElementById('cpAccount')) return;
    var link = document.createElement('a');
    link.href = 'account.html';
    link.className = 'cp-account';
    link.id = 'cpAccount';
    link.innerHTML =
      '<span class="cp-account-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>' +
      '<span class="cp-account-text"><strong id="cpAccountTitle">Account</strong><span class="cp-account-sub" id="cpAccountSub">Sign in &middot; Your orders</span></span>' +
      '<span class="cp-account-arrow" aria-hidden="true">&rsaquo;</span>';
    scroll.insertBefore(link, scroll.firstChild);
    try {
      var email = readAccountEmail();
      if (email) {
        document.getElementById('cpAccountTitle').textContent = 'Hi, ' + email.split('@')[0];
        document.getElementById('cpAccountSub').textContent = 'View your orders';
        link.classList.add('signed-in');
      }
    } catch (e) { /* keep the generic signed-out label */ }
  }
  renderAccountButton();

  // Navbar account button — same signed-in hint as the side-panel link.
  function syncNavAccountButton() {
    var btn = document.getElementById('navAccountBtn');
    if (!btn) return;
    var email = readAccountEmail();
    if (email) {
      btn.classList.add('signed-in');
      btn.title = 'Account · ' + email;
    } else {
      btn.classList.remove('signed-in');
      btn.title = 'Account';
    }
  }
  syncNavAccountButton();

  // Get consent preferences - defined early for account dropdown
  function getConsent() {
    var consent = localStorage.getItem('evora_consent');
    if (!consent) return { essential: true, preferences: true, cart: true };
    return JSON.parse(consent);
  }
  window.getConsent = getConsent;

  // ---------- Account dropdown (Settings: Language, Theme, Currency) ----------
  (function () {
    var wrap = document.getElementById('accountWrap');
    var btn = document.getElementById('navAccountBtn');
    var dropdown = document.getElementById('accountDropdown');
    if (!wrap || !btn || !dropdown) return;

    // Load saved preferences from localStorage
    var prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem('evora_prefs') || '{}');
    } catch (e) {}

    // Ensure I18N_LOADER is available for applyTranslations
    if (!window.I18N_LOADER) {
      // Fallback: simple in-page translation
      window.I18N_LOADER = {
        loadLanguage: function() {},
        applyTranslations: function() {
          var lang = document.documentElement.getAttribute('lang') || 'en';
          var elements = document.querySelectorAll('[data-i18n]');
          elements.forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            var translated = I18N[lang] && I18N[lang][key];
            if (translated !== undefined) {
              el.textContent = translated;
            }
          });
        }
      };
    }

    function applyPreferences() {
      // Consent check
      var consent = getConsent();
      var canSavePrefs = consent && consent.preferences !== false;

      // Theme
      var theme = prefs.theme || 'light';
      document.documentElement.setAttribute('data-theme', theme);
      document.documentElement.dir = prefs.language === 'ur' ? 'rtl' : 'ltr';
      updateRadioGroup('theme', theme);

      // Apply translations
      applyTranslations();

      // Currency
      var currency = prefs.currency || 'PKR';
      window.EVORA_API = window.EVORA_API || {};
      window.EVORA_API.currency = currency;
      updateRadioGroup('currency', currency);

      // Language
      var language = prefs.language || 'en';
      document.documentElement.setAttribute('lang', language === 'ur' ? 'ur' : 'en');
      updateRadioGroup('language', language);
    }

    function updateRadioGroup(setting, value) {
      var options = dropdown.querySelectorAll('.dropdown-option[data-setting="' + setting + '"]');
      options.forEach(function (opt) {
        var checked = opt.getAttribute('data-value') === value;
        opt.setAttribute('aria-checked', checked ? 'true' : 'false');
      });
    }

    function savePreferences() {
      localStorage.setItem('evora_prefs', JSON.stringify(prefs));
    }

    function toggleDropdown(force) {
      var isOpen = dropdown.classList.toggle('open', force);
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    function closeDropdown() {
      toggleDropdown(false);
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      toggleDropdown(!dropdown.classList.contains('open'));
    });

    // Dropdown option clicks
    dropdown.addEventListener('click', function (e) {
      var option = e.target.closest('.dropdown-option');
      if (!option) return;

      var setting = option.getAttribute('data-setting');
      var value = option.getAttribute('data-value');
      prefs[setting] = value;
      savePreferences();
      applyPreferences();
      closeDropdown();
    });

    // Click outside to close
    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) closeDropdown();
    });

    // Escape key to close
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDropdown();
    });

    // Initialize
    applyPreferences();
  })();

  // ---------- Deals / category slider ----------
  var track = document.getElementById('dealsTrack');
  var prevBtn = document.getElementById('dealsPrev');
  var nextBtn = document.getElementById('dealsNext');

  function stepSize() {
    var card = track.querySelector('.deal-pill');
    var gap = 16;
    return card ? card.offsetWidth + gap : 240;
  }

  if (track && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -stepSize() * 2, behavior: scrollBehavior() });
    });
    nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: stepSize() * 2, behavior: scrollBehavior() });
    });
  }

  // ---------- Deal banner carousel (autoplay every 3s) ----------
  // The slides and dots are built asynchronously by loadSiteContent() from the
  // site-content API, so this block only wires the controls and re-queries the
  // DOM on every move. That keeps the arrows and autoplay working no matter when
  // the slides arrive (a captured node list goes stale the moment the track is
  // rebuilt and wipes the carousel).
  var carousel = document.getElementById('dealCarousel');
  if (carousel) {
    var prevArrow = document.getElementById('carouselPrev');
    var nextArrow = document.getElementById('carouselNext');
    var AUTOPLAY_MS = 3000;
    var intervalId = null;

    function getSlides() {
      return Array.prototype.slice.call(carousel.querySelectorAll('.carousel-slide'));
    }
    function getDots() {
      return Array.prototype.slice.call(carousel.querySelectorAll('.carousel-dot'));
    }
    function getCurrent() {
      var slides = getSlides();
      var active = carousel.querySelector('.carousel-slide.active');
      var idx = slides.indexOf(active);
      return idx >= 0 ? idx : 0;
    }

    function goTo(index) {
      var slides = getSlides();
      var dots = getDots();
      if (slides.length === 0) return;
      var i = (index + slides.length) % slides.length;
      slides.forEach(function (s) { s.classList.remove('active'); });
      dots.forEach(function (d) { d.classList.remove('active'); });
      slides[i].classList.add('active');
      if (dots[i]) dots[i].classList.add('active');
      // Update the per-slide button label to match the active slide
      var shopBtn = document.getElementById('carouselShopBtn');
      if (shopBtn) shopBtn.textContent = slides[i].getAttribute('data-btnlabel') || 'Shop Now';
    }

    function next() { goTo(getCurrent() + 1); }
    function prev() { goTo(getCurrent() - 1); }

    function startAutoplay() {
      if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (intervalId) window.clearInterval(intervalId);
      intervalId = window.setInterval(next, AUTOPLAY_MS);
    }
    function stopAutoplay() {
      if (intervalId) window.clearInterval(intervalId);
      intervalId = null;
    }
    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (nextArrow) nextArrow.addEventListener('click', function () { next(); restartAutoplay(); });
    if (prevArrow) prevArrow.addEventListener('click', function () { prev(); restartAutoplay(); });

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', startAutoplay);

    // Touch swipe support for mobile
    var touchStartX = 0;
    var touchEndX = 0;
    carousel.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) { next(); } else { prev(); }
      }
      startAutoplay();
    }, { passive: true });

    // Delegate dot clicks (dots are built by loadSiteContent())
    carousel.addEventListener('click', function (e) {
      var dot = e.target.closest('.carousel-dot');
      if (!dot) return;
      var dots = getDots();
      var i = dots.indexOf(dot);
      if (i >= 0) { goTo(i); restartAutoplay(); }
    });

    // Start autoplay once slides exist. loadSiteContent() rebuilds the track
    // asynchronously, so poll until the first slide is in the DOM.
    function tryStart() {
      if (getSlides().length > 0) { startAutoplay(); }
      else setTimeout(tryStart, 50);
    }
    tryStart();
  }

  // ---------- Search bar + menu category tabs ----------
  function initMenuFilters() {
  var searchForm = document.getElementById('menuSearchForm');
  var searchInput = document.getElementById('menuSearchInput');
  var menuGrid = document.getElementById('menuGrid');
  var menuNoResults = document.getElementById('menuNoResults');
  var menuFiltersBtn = document.getElementById('menuFiltersBtn');
  var menuFiltersPanel = document.getElementById('menuFiltersPanel');
  var menuFiltersPanelOverlay = document.getElementById('menuFiltersPanelOverlay');
  var menuFiltersActive = document.getElementById('menuFiltersActive');

  if (menuGrid) {
    // ----- Menu page: filters panel + live search, combined -----
    var filterOptions = Array.prototype.slice.call(document.querySelectorAll('.filter-option'));
    var cards = Array.prototype.slice.call(menuGrid.querySelectorAll('.menu-card'));

    // Populate category counts on the filter options
    filterOptions.forEach(function (opt) {
      var f = opt.dataset.filter;
      var countEl = opt.querySelector('.filter-option-count');
      if (!countEl) return;
      var n = f === 'all'
        ? cards.length
        : cards.filter(function (c) { return c.dataset.category === f; }).length;
      countEl.textContent = String(n);
    });

    var currentFilter = 'all';

    var applyMenuFilters = function () {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var visibleCount = 0;

      cards.forEach(function (card) {
        var matchesCategory = currentFilter === 'all' || card.dataset.category === currentFilter;
        var titleEl = card.querySelector('.menu-title');
        var descEl = card.querySelector('.menu-desc');
        var haystack = ((titleEl ? titleEl.textContent : '') + ' ' + (descEl ? descEl.textContent : '')).toLowerCase();
        var matchesQuery = query === '' || haystack.indexOf(query) !== -1;
        var show = matchesCategory && matchesQuery;
        // The grid item is the wrapping <a>, not the inner card. Hiding only
        // the card left empty cells behind, which made the grid look ragged.
        var gridItem = card.closest('.menu-card-link') || card;
        gridItem.style.display = show ? '' : 'none';
        if (show) visibleCount += 1;
      });

      if (menuNoResults) {
        menuNoResults.style.display = visibleCount === 0 ? '' : 'none';
      }
    };

    function openFiltersPanel() {
      if (!menuFiltersPanel) return;
      menuFiltersPanel.classList.add('open');
      menuFiltersPanel.setAttribute('aria-hidden', 'false');
      if (menuFiltersPanelOverlay) menuFiltersPanelOverlay.classList.add('open');
      if (menuFiltersBtn) menuFiltersBtn.setAttribute('aria-expanded', 'true');
    }

    function closeFiltersPanel() {
      if (!menuFiltersPanel) return;
      menuFiltersPanel.classList.remove('open');
      menuFiltersPanel.setAttribute('aria-hidden', 'true');
      if (menuFiltersPanelOverlay) menuFiltersPanelOverlay.classList.remove('open');
      if (menuFiltersBtn) menuFiltersBtn.setAttribute('aria-expanded', 'false');
    }

    filterOptions.forEach(function (opt) {
      opt.addEventListener('click', function () {
        filterOptions.forEach(function (o) { o.classList.remove('active'); });
        opt.classList.add('active');
        currentFilter = opt.dataset.filter;
        if (menuFiltersActive) {
          var label = opt.querySelector('.filter-option-label');
          menuFiltersActive.textContent = label ? label.textContent : 'All';
        }
        closeFiltersPanel();
        applyMenuFilters();
      });
    });

    if (menuFiltersBtn) {
      menuFiltersBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (menuFiltersPanel && menuFiltersPanel.classList.contains('open')) {
          closeFiltersPanel();
        } else {
          openFiltersPanel();
        }
      });
    }
    if (menuFiltersPanelOverlay) menuFiltersPanelOverlay.addEventListener('click', closeFiltersPanel);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeFiltersPanel();
    });

    if (searchInput) {
      var urlParams = new URLSearchParams(window.location.search);
      var qParam = urlParams.get('q');
      if (qParam) searchInput.value = qParam;
      var filterParam = urlParams.get('filter');
      if (filterParam) {
        var f = filterParam.toLowerCase();
        var match = filterOptions.find(function (o) { return o.dataset.filter === f; });
        if (match) {
          filterOptions.forEach(function (o) { o.classList.remove('active'); });
          match.classList.add('active');
          currentFilter = f;
          var lbl = match.querySelector('.filter-option-label');
          if (menuFiltersActive && lbl) menuFiltersActive.textContent = lbl.textContent;
        }
      }
      searchInput.addEventListener('input', applyMenuFilters);
    }

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
      });
    }

    applyMenuFilters();
  } else if (searchInput) {
    // ----- Other pages (e.g. homepage): animated placeholder, submit goes to the menu -----
    var searchSuggestions = catalogItems().slice(0, 5).map(function (p) { return p.name + '...'; });
    if (!searchSuggestions.length) searchSuggestions = ['products...'];
    searchInput.setAttribute('placeholder', 'Search for ' + searchSuggestions[0]);
    var suggestionIndex = 0;
    window.setInterval(function () {
      if (document.activeElement === searchInput || searchInput.value) return;
      suggestionIndex = (suggestionIndex + 1) % searchSuggestions.length;
      searchInput.setAttribute('placeholder', 'Search for ' + searchSuggestions[suggestionIndex]);
    }, 2600);

    if (searchForm) {
      searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = searchInput.value.trim();
        window.location.href = 'menu.html' + (q ? ('?q=' + encodeURIComponent(q)) : '');
      });
    }
  }

  }

  // ---------- Contact form (now posts to /api/contact on the server) ----------
  var contactForm = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');
  if (contactForm && formStatus) {
    var contactSubmitBtn = contactForm.querySelector('button[type="submit"]');
    var originalBtnText = contactSubmitBtn ? contactSubmitBtn.textContent : '';
    var contactErrEl = document.getElementById('contactError');

    function showContactError(msg) {
      if (!contactErrEl) {
        // Fall back to the form status box if no dedicated error slot exists
        formStatus.textContent = msg;
        formStatus.classList.add('show', 'is-error');
        return;
      }
      contactErrEl.textContent = msg;
      contactErrEl.style.display = '';
    }
    function hideContactError() {
      if (!contactErrEl) {
        formStatus.classList.remove('is-error');
        return;
      }
      contactErrEl.style.display = 'none';
      contactErrEl.textContent = '';
    }

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideContactError();
      formStatus.classList.remove('show');

      var payload = {
        name: (document.getElementById('cf-name')    || {}).value || '',
        email: (document.getElementById('cf-email')  || {}).value || '',
        phone: (document.getElementById('cf-phone')  || {}).value || '',
        subject: (document.getElementById('cf-subject') || {}).value || 'general',
        message: (document.getElementById('cf-message') || {}).value || ''
      };

      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = 'Sending…';
      }

      EVORA_API.fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          if (!r.ok) {
            return r.json().catch(function () { return {}; }).then(function (body) {
              throw new Error(body.error || ('Server responded with ' + r.status));
            });
          }
          return r.json();
        })
        .then(function () {
          formStatus.classList.add('show');
          formStatus.classList.remove('is-error');
          formStatus.textContent = "Thanks! Your message has been received — we'll be in touch soon.";
          contactForm.reset();
          formStatus.scrollIntoView({ behavior: scrollBehavior(), block: 'nearest' });
        })
        .catch(function (err) {
          var msg = (err && err.message === 'backend-not-found')
            ? "We couldn't reach the Evora order service, so we can't send your message yet. " +
              'Please check your connection and try again in a moment.'
            : (err.message || "We couldn't send your message — please try again.");
          showContactError(msg);
        })
        .then(function () {
          if (contactSubmitBtn) {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.textContent = originalBtnText || 'Send Message';
          }
        });
    });
  }

  async function initStorefront() {
  try {
    await window.EVORA_API.catalogReady;
    renderProductGrids();
    renderCategories();
    initMenuFilters();

  // ---------- Cart ----------
  // Migrate any old "karachibites_cart" data so users coming from the
  // previous version don't lose their bag.
  try {
    var oldCart = window.localStorage.getItem('karachibites_cart');
    if (oldCart && !window.localStorage.getItem('evora_cart')) {
      window.localStorage.setItem('evora_cart', oldCart);
      window.localStorage.removeItem('karachibites_cart');
    }
  } catch (e) { /* storage unavailable */ }

  var CART_STORAGE_KEY = 'evora_cart';

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCart(cartObj) {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartObj));
    } catch (e) {
      /* storage unavailable, ignore */
    }
  }

  function formatPrice(n) {
    var currency = window.EVORA_API && window.EVORA_API.currency || 'PKR';
    var amount = Number(n);
    if (currency === 'USD') {
      // Convert PKR to USD at rate ~280
      amount = (amount / 280).toFixed(2);
    }
    return currency + ' ' + amount.toLocaleString('en-US');
  }

  var productsById = Object.create(null);
  catalogItems().forEach(function (p) { productsById[p.id] = p; });

  // Migrate legacy name keys once. IDs survive renames; all display data comes
  // from today's catalogue. Missing/unavailable items and invalid quantities go.
  var storedCart = loadCart();
  var cart = Object.create(null);
  if (storedCart && typeof storedCart === 'object' && !Array.isArray(storedCart)) {
    Object.keys(storedCart).forEach(function (key) {
      var item = storedCart[key];
      if (!item || typeof item !== 'object') return;
      var p = item.id ? productsById[item.id] : productsById[key];
      if (!item.id && !p) {
        p = catalogItems().find(function (product) { return product.name === (item.name || key); });
      }
      var qty = Number(item.qty);
      if (!p || !Number.isSafeInteger(qty) || qty <= 0) return;
      qty += cart[p.id] ? cart[p.id].qty : 0;
      if (!Number.isSafeInteger(qty)) return;
      cart[p.id] = { id: p.id, name: p.name, price: p.price, qty: qty };
    });
  }
  saveCart(cart);

  function productImage(id) {
    return productsById[id] ? productsById[id].image : '';
  }

  var UPSELL_ITEMS = catalogItems();

  function cartTotals() {
    var count = 0;
    var total = 0;
    Object.keys(cart).forEach(function (key) {
      count += cart[key].qty;
      total += cart[key].qty * cart[key].price;
    });
    return { count: count, total: total };
  }

  function renderCartBadge() {
    var totals = cartTotals();
    document.querySelectorAll('.cart-wrap .badge').forEach(function (b) {
      b.textContent = totals.count;
    });
  }

  function renderCartPanel() {
    var itemsWrap = document.getElementById('cartPanelItems');
    if (!itemsWrap) return;

    var keys = Object.keys(cart);
    var totals = cartTotals();

    if (keys.length === 0) {
      itemsWrap.innerHTML = '<div class="cp-empty">' +
        '<img src="assets/icon-cart.svg" alt="">' +
        '<p>Your bag is empty</p>' +
        '<a href="menu.html" class="btn btn-primary btn-sm">Shop Now</a>' +
        '</div>';
    } else {
      var html = '';
      keys.forEach(function (key) {
        var item = cart[key];
        html += '<div class="cp-item">' +
          '<img class="cp-item-img" src="' + escapeHtml(productImage(item.id)) + '" alt="' + escapeHtml(item.name) + '">' +
          '<div class="cp-item-info">' +
            '<div class="cp-item-name">' + escapeHtml(item.name) + '</div>' +
            '<div class="cp-item-price">' + priceGroupHtml(productsById[item.id] || item) + '</div>' +
          '</div>' +
          '<div class="cp-item-qty">' +
            '<button type="button" class="cp-minus" data-key="' + escapeHtml(key) + '" aria-label="Remove one ' + escapeHtml(item.name) + '">&minus;</button>' +
            '<span class="cp-item-qty-value">' + item.qty + '</span>' +
            '<button type="button" class="cp-plus" data-key="' + escapeHtml(key) + '" aria-label="Add one more ' + escapeHtml(item.name) + '">&plus;</button>' +
          '</div>' +
          '</div>';
      });
      itemsWrap.innerHTML = html;

      itemsWrap.querySelectorAll('.cp-minus').forEach(function (btn) {
        btn.addEventListener('click', function () {
          decrementItem(btn.getAttribute('data-key'));
        });
      });
      itemsWrap.querySelectorAll('.cp-plus').forEach(function (btn) {
        btn.addEventListener('click', function () {
          incrementItem(btn.getAttribute('data-key'));
        });
      });
    }

    // ----- Upsell carousel: items not already in the cart -----
    var upsellSection = document.getElementById('cartPanelUpsell');
    var upsellTrack = document.getElementById('cartPanelUpsellTrack');
    if (upsellSection && upsellTrack) {
      var candidates = UPSELL_ITEMS.filter(function (u) { return !cart[u.id]; }).slice(0, 6);
      if (keys.length === 0 || candidates.length === 0) {
        upsellSection.style.display = 'none';
        upsellTrack.innerHTML = '';
      } else {
        upsellSection.style.display = '';
        var uHtml = '';
        candidates.forEach(function (u) {
          uHtml += '<div class="cp-upsell-card">' +
            '<div class="cp-upsell-img-wrap">' +
              '<img src="' + escapeHtml(productImage(u.id)) + '" alt="' + escapeHtml(u.name) + '">' +
              '<button type="button" class="cp-upsell-add" data-id="' + escapeHtml(u.id) + '" aria-label="Add ' + escapeHtml(u.name) + '">&plus;</button>' +
            '</div>' +
            '<div class="cp-upsell-price">' + priceGroupHtml(u) + '</div>' +
            '<div class="cp-upsell-name">' + escapeHtml(u.name) + '</div>' +
            '</div>';
        });
        upsellTrack.innerHTML = uHtml;

        upsellTrack.querySelectorAll('.cp-upsell-add').forEach(function (btn) {
          btn.addEventListener('click', function () {
            addToCart(btn.getAttribute('data-id'));
          });
        });
      }
    }

    // ----- Summary: subtotal + tax + delivery + total -----
    // These must match the checkout page exactly, otherwise the price seems
    // to jump by the delivery charge when the customer gets to checkout.
    var summaryWrap = document.getElementById('cartPanelSummary');
    if (summaryWrap) {
      if (keys.length === 0) {
        summaryWrap.innerHTML = '';
      } else {
        var gst = Math.round(totals.total * GST_RATE);
        var grandTotal = totals.total + gst + DELIVERY_CHARGE;
        summaryWrap.innerHTML =
          '<div class="cp-summary-line">' +
            '<img class="cp-summary-icon" src="assets/icon-total.svg" alt="">' +
            '<span class="cp-summary-label">Subtotal</span>' +
            '<span class="cp-summary-value">' + formatPrice(totals.total) + '</span>' +
          '</div>' +
          '<div class="cp-summary-line">' +
            '<img class="cp-summary-icon" src="assets/icon-tax.svg" alt="">' +
            '<span class="cp-summary-label">Tax (' + Math.round(GST_RATE * 100) + '%)</span>' +
            '<span class="cp-summary-value">' + formatPrice(gst) + '</span>' +
          '</div>' +
          '<div class="cp-summary-line">' +
            '<img class="cp-summary-icon" src="assets/icon-delivery.svg" alt="">' +
            '<span class="cp-summary-label">Delivery</span>' +
            '<span class="cp-summary-value">' + formatPrice(DELIVERY_CHARGE) + '</span>' +
          '</div>' +
          '<div class="cp-summary-line cp-summary-grand">' +
            '<img class="cp-summary-icon" src="assets/icon-total.svg" alt="">' +
            '<span class="cp-summary-label">Total</span>' +
            '<span class="cp-summary-value">' + formatPrice(grandTotal) + '</span>' +
          '</div>';
      }
    }
  }

  // ---------- Cart side panel open/close ----------
  var cartPanel = document.getElementById('cartPanel');
  var cartPanelOverlay = document.getElementById('cartPanelOverlay');
  var cartPanelClose = document.getElementById('cartPanelClose');

  function openCartPanel() {
    if (!cartPanel || !cartPanelOverlay) return;
    cartPanel.classList.add('open');
    cartPanel.setAttribute('aria-hidden', 'false');
    cartPanelOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeCartPanel() {
    if (!cartPanel || !cartPanelOverlay) return;
    cartPanel.classList.remove('open');
    cartPanel.setAttribute('aria-hidden', 'true');
    cartPanelOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  var cartBtn = document.getElementById('cartBtn');
  if (cartBtn) {
    cartBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openCartPanel();
    });
  }
  if (cartPanelClose) cartPanelClose.addEventListener('click', closeCartPanel);
  if (cartPanelOverlay) cartPanelOverlay.addEventListener('click', closeCartPanel);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeCartPanel();
  });

  // Upsell carousel arrows
  var cpUpsellPrev = document.getElementById('cpUpsellPrev');
  var cpUpsellNext = document.getElementById('cpUpsellNext');
  var cpUpsellTrackEl = document.getElementById('cartPanelUpsellTrack');
  if (cpUpsellPrev && cpUpsellNext && cpUpsellTrackEl) {
    cpUpsellPrev.addEventListener('click', function () {
      cpUpsellTrackEl.scrollBy({ left: -220, behavior: scrollBehavior() });
    });
    cpUpsellNext.addEventListener('click', function () {
      cpUpsellTrackEl.scrollBy({ left: 220, behavior: scrollBehavior() });
    });
  }

  function renderFloatBar() {
    var bar = document.getElementById('cartFloatBar');
    if (!bar) return;
    var totals = cartTotals();

    if (totals.count === 0) {
      bar.classList.remove('show');
      return;
    }

    var countEl = bar.querySelector('.cfb-count');
    var priceEl = bar.querySelector('.cfb-price');
    if (countEl) countEl.textContent = totals.count;
    if (priceEl) priceEl.textContent = formatPrice(totals.total);
    bar.classList.add('show');
  }

  // ---------- Checkout page order summary ----------
  var GST_RATE = 0.18;
  var DELIVERY_CHARGE = 200;

  function renderCheckoutPage() {
    var emptyState = document.getElementById('checkoutEmpty');
    var content = document.getElementById('checkoutContent');
    var itemsWrap = document.getElementById('orderItems');
    if (!emptyState || !content || !itemsWrap) return;

    var keys = Object.keys(cart);

    if (keys.length === 0) {
      emptyState.style.display = '';
      content.style.display = 'none';
      return;
    }

    emptyState.style.display = 'none';
    content.style.display = 'grid';

    var html = '';
    keys.forEach(function (key) {
      var item = cart[key];
      var source = productsById[item.id];
      var lineOriginal = source && source.originalPrice ? source.originalPrice * item.qty : null;
      html += '<div class="cart-line-item">' +
        '<span class="cli-name">' + escapeHtml(item.name) + '</span>' +
        '<div class="cli-qty-controls">' +
          '<button type="button" class="cli-qty-btn cli-minus" data-key="' + escapeHtml(key) + '" aria-label="Remove one ' + escapeHtml(item.name) + '">&minus;</button>' +
          '<span class="cli-qty-value">' + item.qty + '</span>' +
          '<button type="button" class="cli-qty-btn cli-plus" data-key="' + escapeHtml(key) + '" aria-label="Add one more ' + escapeHtml(item.name) + '">&plus;</button>' +
        '</div>' +
        '<span class="cli-price">' + priceGroupHtml({ price: item.price * item.qty, originalPrice: lineOriginal }) + '</span>' +
        '</div>';
    });
    itemsWrap.innerHTML = html;

    itemsWrap.querySelectorAll('.cli-minus').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        decrementItem(btn.getAttribute('data-key'));
      });
    });
    itemsWrap.querySelectorAll('.cli-plus').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        incrementItem(btn.getAttribute('data-key'));
      });
    });

    var totals = cartTotals();
    var gst = totals.total * GST_RATE;
    var grandTotal = totals.total + gst + DELIVERY_CHARGE;

    var subtotalEl = document.getElementById('ordSubtotal');
    var gstEl = document.getElementById('ordGst');
    var gstLabelEl = document.getElementById('ordGstLabel');
    var deliveryEl = document.getElementById('ordDelivery');
    var totalEl = document.getElementById('ordTotal');

    if (subtotalEl) subtotalEl.textContent = formatPrice(totals.total);
    if (gstEl) gstEl.textContent = formatPrice(Math.round(gst));
    if (gstLabelEl) gstLabelEl.textContent = 'GST (' + Math.round(GST_RATE * 100) + '%)';
    if (deliveryEl) deliveryEl.textContent = formatPrice(DELIVERY_CHARGE);
    if (totalEl) totalEl.textContent = formatPrice(Math.round(grandTotal));
  }

  function renderCart() {
    renderCartBadge();
    renderCartPanel();
    renderFloatBar();
    renderCheckoutPage();
    syncProductCards();
    window.dispatchEvent(new CustomEvent('evora:cart-updated'));
  }

  function addToCart(id) {
    setQty(id, (cart[id] ? cart[id].qty : 0) + 1);
  }

  // ---------- Public cart API ----------
  // product.html has its own "+" / "+/-" buttons. It used to call a global
  // renderCart(), but this whole file is one IIFE, so no such global existed
  // - the call silently did nothing and the floating "View Cart" bar (and the
  // badge) never appeared on that page. These functions are the supported way
  // to talk to the cart, so the cart logic lives in exactly one place.
  window.EVORA_CART = {
    render: renderCart,
    add: addToCart,
    setQty: setQty,
    get: function () { return cart; },
    count: function () { return cartTotals().count; }
  };

  function incrementItem(id) {
    if (cart[id]) addToCart(id);
  }

  // Only live catalogue IDs can enter the cart; never trust a caller's price.
  function setQty(id, qty) {
    if (!orderingReady) return;
    var p = productsById[id];
    var n = Number(qty);
    if (!p || !Number.isSafeInteger(n) || n < 0) return;
    if (n === 0) delete cart[id];
    else cart[id] = { id: p.id, name: p.name, price: p.price, qty: n };
    saveCart(cart);
    renderCart();
  }

  function decrementItem(id) {
    if (cart[id]) setQty(id, cart[id].qty - 1);
  }

  // Delegation also covers related cards inserted after cartReady. Prevent
  // the wrapping product link from navigating when a quantity button is used.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.menu-card .add-btn, .menu-card .qty-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var card = btn.closest('.menu-card');
    var id = card.getAttribute('data-product-id');
    if (btn.classList.contains('qty-minus')) decrementItem(id);
    else addToCart(id);
  });

  function syncProductCards() {
    document.querySelectorAll('.menu-card[data-product-id]').forEach(function (card) {
      var item = cart[card.getAttribute('data-product-id')];
      if (item) {
        showQtyControl(card);
        var value = card.querySelector('.qty-value');
        if (value) value.textContent = String(item.qty);
      } else {
        hideQtyControl(card);
      }
    });
  }

  function showQtyControl(card) {
    var addBtn = card.querySelector('.add-btn');
    var qtyControl = card.querySelector('.qty-control');
    if (addBtn) addBtn.style.display = 'none';
    if (qtyControl) qtyControl.style.display = 'inline-flex';
  }

  function hideQtyControl(card) {
    var addBtn = card.querySelector('.add-btn');
    var qtyControl = card.querySelector('.qty-control');
    var valueEl = card.querySelector('.qty-value');
    if (addBtn) addBtn.style.display = 'inline-flex';
    if (qtyControl) qtyControl.style.display = 'none';
    if (valueEl) valueEl.textContent = '1';
  }

  // Floating bar opens the cart side panel
  var floatBar = document.getElementById('cartFloatBar');
  if (floatBar) {
    floatBar.addEventListener('click', function (e) {
      e.stopPropagation();
      openCartPanel();
    });
    floatBar.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCartPanel();
      }
    });
  }

  renderCart();

  // ---------- Checkout: payment method selection ----------
  var paymentOptions = document.getElementById('paymentOptions');
  var cardDetail = document.getElementById('cardDetail');
  var walletDetail = document.getElementById('walletDetail');
  var walletLabel = document.getElementById('walletLabel');
  var walletNote = document.getElementById('walletNote');
  var walletNumberInput = document.getElementById('co-wallet-number');
  var cardNumberInput = document.getElementById('co-card-number');
  var cardExpiryInput = document.getElementById('co-card-expiry');
  var cardCvvInput = document.getElementById('co-card-cvv');

  var paymentLabels = {
    cod: 'Cash on Delivery',
    card: 'Credit / Debit Card',
    jazzcash: 'JazzCash',
    easypaisa: 'EasyPaisa'
  };

  function setRequired(input, isRequired) {
    if (!input) return;
    if (isRequired) {
      input.setAttribute('required', 'required');
    } else {
      input.removeAttribute('required');
    }
  }

  function updatePaymentUI() {
    if (!paymentOptions) return;
    var selected = paymentOptions.querySelector('input[name="payment"]:checked');
    var value = selected ? selected.value : 'cod';

    paymentOptions.querySelectorAll('.payment-option').forEach(function (label) {
      var input = label.querySelector('input[type="radio"]');
      label.classList.toggle('is-selected', !!input && input.checked);
    });

    if (cardDetail) cardDetail.style.display = value === 'card' ? '' : 'none';
    setRequired(cardNumberInput, value === 'card');
    setRequired(cardExpiryInput, value === 'card');
    setRequired(cardCvvInput, value === 'card');

    var isWallet = value === 'jazzcash' || value === 'easypaisa';
    if (walletDetail) walletDetail.style.display = isWallet ? '' : 'none';
    setRequired(walletNumberInput, isWallet);

    if (isWallet && walletLabel && walletNote) {
      var walletName = paymentLabels[value];
      walletLabel.textContent = walletName + ' Mobile Number';
      walletNote.textContent = "You'll get a payment prompt on this number to confirm via " + walletName + '.';
    }
  }

  if (paymentOptions) {
    paymentOptions.querySelectorAll('input[name="payment"]').forEach(function (input) {
      input.addEventListener('change', updatePaymentUI);
    });
    updatePaymentUI();
  }

  // ---------- Checkout: place order ----------
  // CHANGED: this now sends the order to a real backend (POST /api/orders)
  // instead of just showing a fake success message. See server/server.js
  // for the Express endpoint that receives this data.
  var checkoutForm = document.getElementById('checkoutForm');
  var checkoutContent = document.getElementById('checkoutContent');
  var checkoutSuccess = document.getElementById('checkoutSuccess');
  var successMessage = document.getElementById('successMessage');
  var checkoutError = document.getElementById('checkoutError');
  var placeOrderBtn = document.getElementById('placeOrderBtn');
  var orderPending = false;
  var orderNeedsReview = false;

  // Where the backend is running. The Express server in /server serves the
  // whole site AND this API from the same origin, so a relative path works
  // with no CORS setup needed. Change this only if you host the API elsewhere.
  var ORDER_API_URL = '/api/orders';

  function showCheckoutError(message) {
    if (!checkoutError) return;
    checkoutError.textContent = message;
    checkoutError.style.display = '';
  }

  function hideCheckoutError() {
    if (!checkoutError) return;
    checkoutError.style.display = 'none';
    checkoutError.textContent = '';
  }

  function setPlaceOrderLoading(isLoading) {
    orderPending = isLoading;
    if (!placeOrderBtn) return;
    placeOrderBtn.disabled = isLoading || orderNeedsReview;
    placeOrderBtn.classList.toggle('is-loading', isLoading);
    placeOrderBtn.textContent = isLoading ? 'Placing order…' : 'Place Order';
  }

  if (checkoutForm && checkoutContent && checkoutSuccess) {
    checkoutForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!orderingReady || orderPending || orderNeedsReview) return;
      hideCheckoutError();

      var totals = cartTotals();
      if (totals.count === 0) return;

      // The location picker owns the address now: make sure city, area and
      // street are set, and flush its composed values into the hidden fields.
      if (window.EVORA_LOCATION && typeof window.EVORA_LOCATION.validate === 'function') {
        var locCheck = window.EVORA_LOCATION.validate();
        if (!locCheck.ok) {
          showCheckoutError(locCheck.message);
          if (window.EVORA_LOCATION.focusInvalid) window.EVORA_LOCATION.focusInvalid();
          return;
        }
        window.EVORA_LOCATION.sync();
      }

      var gst = Math.round(totals.total * GST_RATE);
      var grandTotal = totals.total + gst + DELIVERY_CHARGE;

      var selected = paymentOptions ? paymentOptions.querySelector('input[name="payment"]:checked') : null;
      var paymentValue = selected ? selected.value : 'cod';
      var paymentName = paymentLabels[paymentValue] || 'Cash on Delivery';

      // ----- Build the JSON payload the backend will receive -----
      // (name, email, address come straight from the form fields the
      // user just filled in; items come from the cart object)
      var itemsPayload = Object.keys(cart).map(function (key) {
        var item = cart[key];
        return { id: item.id, name: item.name, price: item.price, qty: item.qty };
      });

      var orderPayload = {
        customer: {
          name: document.getElementById('co-name').value.trim(),
          email: document.getElementById('co-email').value.trim(),
          phone: document.getElementById('co-phone').value.trim(),
          address: document.getElementById('co-address').value.trim(),
          area: document.getElementById('co-area').value
        },
        items: itemsPayload,
        payment: {
          method: paymentValue,
          methodLabel: paymentName
        },
        totals: {
          subtotal: totals.total,
          gst: gst,
          deliveryCharge: DELIVERY_CHARGE,
          total: grandTotal
        }
      };

      // ----- Send it to the backend -----
      setPlaceOrderLoading(true);

      EVORA_API.fetch(ORDER_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      })
        .then(function (response) {
          // Always read the body once so we can show the server's real
          // error message if the order fails — the generic "check your
          // connection" message isn't very helpful otherwise.
          return response.json().catch(function () { return {}; }).then(function (body) {
            return { ok: response.ok, status: response.status, body: body };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            var serverMsg = (result.body && (result.body.error ||
              (result.body.details && result.body.details.join('; ')))) || ('Server responded with ' + result.status);
            if (result.status === 409) {
              orderNeedsReview = true;
              serverMsg += ' Reload to review current products and prices before placing your order again.';
            }
            throw new Error(serverMsg);
          }

          var data = result.body || {};
          var orderId = data.orderId || ('EVR-' + Math.floor(100000 + Math.random() * 900000));
          var confirmedTotal = data.totals && data.totals.total;
          var payLine = 'Please check your confirmation for payment details.';
          if (typeof confirmedTotal === 'number' && Number.isFinite(confirmedTotal)) {
            payLine = paymentValue === 'cod'
              ? "You'll pay " + formatPrice(confirmedTotal) + ' in cash when your order arrives.'
              : 'Your payment of ' + formatPrice(confirmedTotal) + ' via ' + paymentName + ' is being confirmed.';
          }

          if (successMessage) {
            successMessage.textContent = 'Order #' + orderId + ' placed! ' + payLine;
          }

          cart = Object.create(null);
          saveCart(cart);
          renderCart();

          checkoutContent.style.display = 'none';
          checkoutSuccess.style.display = '';
          checkoutSuccess.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
        })
        .catch(function (err) {
          // Network error (server down / wrong port / file://), non-2xx
          // response, or a thrown validation error from the server.
          // Keep the cart intact and surface the real reason so the user
          // can fix it instead of guessing.
          console.error('Order submission failed:', err);

          var hint;
          if (err && err.message === 'backend-not-found') {
            hint = "We couldn't reach the Evora order service, so we can't send your order yet. " +
                   'Please check your connection and try again in a moment.';
          } else if (err instanceof TypeError) {
            // fetch() throws TypeError for network failures
            hint = "We couldn't reach our order server — please check your connection and try again in a moment.";
          } else {
            hint = "Couldn't place your order: " + err.message;
          }
          showCheckoutError(hint);
        })
        .finally(function () {
          setPlaceOrderLoading(false);
        });
    });
  }

    orderingReady = true;
    lockOrdering(false);
    resolveCartReady(window.EVORA_CART);
    window.dispatchEvent(new CustomEvent('evora:cart-ready'));
  } catch (err) {
    orderingReady = false;
    window.EVORA_CART = null;
    lockOrdering(true);
    var message = 'Products could not be loaded. Ordering is unavailable. Please reload to try again.';
    document.querySelectorAll('[data-products]').forEach(function (grid) {
      grid.textContent = message;
      grid.setAttribute('aria-busy', 'false');
      grid.setAttribute('role', 'alert');
    });
    var notice = document.createElement('p');
    notice.className = 'checkout-error';
    notice.setAttribute('role', 'alert');
    notice.textContent = message;
    var header = document.querySelector('header');
    if (header) header.insertAdjacentElement('afterend', notice);
    else document.body.appendChild(notice);
    rejectCartReady(err);
  }
  }
  initStorefront();

  // ---------- Highlight current page ----------
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.options-link, .footer-link').forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('w--current');
    }
  });

  // ---------- Floating action buttons ----------
  var floatingTop = document.getElementById('floatingTop');
  var floatingSearch = document.getElementById('floatingSearch');
  var menuSearchInput = document.getElementById('menuSearchInput');
  var searchBarSection = document.querySelector('.search-bar-section') ||
    (menuSearchInput ? menuSearchInput.closest('section') : null);

  // ---------- Navbar search button (slide to search bar) ----------
  var navSearchBtn = document.getElementById('navSearchBtn');
  if (navSearchBtn) {
    navSearchBtn.addEventListener('click', function () {
      if (!menuSearchInput || !searchBarSection) {
        // Pages without their own search field send the visitor to the menu.
        window.location.href = 'menu.html';
      } else {
        var rect = searchBarSection.getBoundingClientRect();
        var targetY = window.scrollY + rect.top - 80;
        window.scrollTo({ top: Math.max(targetY, 0), behavior: scrollBehavior() });
        setTimeout(function () {
          menuSearchInput.focus({ preventScroll: true });
          menuSearchInput.select();
        }, 380);
      }
    });
  }

  function syncFloatingVisibility() {
    var show = window.scrollY > 240;
    if (floatingTop) floatingTop.classList.toggle('visible', show);
    if (floatingSearch) floatingSearch.classList.toggle('visible', show);
  }

  if (floatingTop) {
    floatingTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
    });
  }

  // Loading overlay logic
  var loadingOverlay = document.getElementById('loadingOverlay');
  var loadingText = document.getElementById('loadingText');
  if (loadingOverlay && loadingText) {
    var words = ["LOADING", "EVERYDAY", "STYLE"];
    loadingText.innerHTML = '';
    words.forEach(function (w, idx) {
      var span = document.createElement('span');
      span.className = 'loading-word';
      span.style.animationDelay = (idx * 0.25) + 's';
      span.textContent = w;
      loadingText.appendChild(span);
    });

    window.addEventListener('load', function () {
      setTimeout(function () {
        loadingOverlay.classList.add('fade-out');
        setTimeout(function () {
          loadingOverlay.remove();
        }, 600);
      }, 500);
    });
    // Fallback in case load event already fired
    setTimeout(function () {
      if (document.body.contains(loadingOverlay)) {
        loadingOverlay.classList.add('fade-out');
        setTimeout(function () {
          if (document.body.contains(loadingOverlay)) loadingOverlay.remove();
        }, 600);
      }
    }, 2500);
  }

  if (floatingSearch) {
    if (!menuSearchInput || !searchBarSection) {
      // Pages without their own search field send the visitor to the menu.
      floatingSearch.addEventListener('click', function () {
        window.location.href = 'menu.html';
      });
    } else {
      floatingSearch.addEventListener('click', function () {
        var rect = searchBarSection.getBoundingClientRect();
        var targetY = window.scrollY + rect.top - 80;
        window.scrollTo({ top: Math.max(targetY, 0), behavior: scrollBehavior() });
        setTimeout(function () {
          menuSearchInput.focus({ preventScroll: true });
          menuSearchInput.select();
        }, 380);
      });
    }
  }

  if (floatingTop || floatingSearch) {
    window.addEventListener('scroll', syncFloatingVisibility, { passive: true });
    syncFloatingVisibility();
  }

  // ---------- Cookie Consent Banner ----------
  (function () {
    var banner = document.getElementById('cookieBanner');
    var acceptBtn = document.getElementById('cookieAccept');
    var rejectBtn = document.getElementById('cookieReject');
    var customizeBtn = document.getElementById('cookieCustomize');
    var savePrefsBtn = document.getElementById('cookieSavePrefs');
    var customizePanel = document.getElementById('cookieCustomizePanel');
    var essentialCheck = document.getElementById('cookieEssential');
    var preferencesCheck = document.getElementById('cookiePreferences');
    var cartCheck = document.getElementById('cookieCart');

    // Check for existing consent
    function hasConsent() {
      var consent = localStorage.getItem('evora_consent');
      return consent !== null;
    }

    // Save consent preferences
    function saveConsent(preferences) {
      localStorage.setItem('evora_consent', JSON.stringify(preferences));
    }

    // Show banner if no consent exists
    if (banner && !hasConsent()) {
      banner.hidden = false;
    }

    // Accept All
    if (acceptBtn) {
      acceptBtn.addEventListener('click', function () {
        saveConsent({ essential: true, preferences: true, cart: true });
        if (banner) banner.hidden = true;
      });
    }

    // Reject All
    if (rejectBtn) {
      rejectBtn.addEventListener('click', function () {
        saveConsent({ essential: true, preferences: false, cart: false });
        if (banner) banner.hidden = true;
      });
    }

    // Toggle customize panel
    if (customizeBtn) {
      customizeBtn.addEventListener('click', function () {
        if (customizePanel) {
          customizePanel.hidden = !customizePanel.hidden;
        }
      });
    }

    // Save Preferences
    if (savePrefsBtn) {
      savePrefsBtn.addEventListener('click', function () {
        var preferences = {
          essential: essentialCheck.checked,
          preferences: preferencesCheck.checked,
          cart: cartCheck.checked
        };
        saveConsent(preferences);
        if (customizePanel) {
          customizePanel.hidden = true;
        }
        if (banner) {
          banner.hidden = true;
        }
      });
    }
  })();

  });
})();
