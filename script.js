(function(){
  "use strict";

  document.getElementById('year').textContent = "© " + new Date().getFullYear() + " Cookies Castle. All rights reserved.";

  /* ---------------- PRODUCT DATA ---------------- */
  var PRODUCTS = [
    { id:"choco-chip", name:"Choco Chip Cookies", price:200, popular:true,
      desc:"Classic chocolate chunk cookies — crisp edges, gooey centre.",
      img:"https://images.unsplash.com/photo-1571165841024-2ce92069301d?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"double-choc", name:"Double Chocolate Fudge", price:220, popular:true,
      desc:"Rich cocoa dough loaded with dark chocolate chips.",
      img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"red-velvet", name:"Red Velvet White Choc", price:240, popular:true,
      desc:"Cocoa-kissed red velvet dough with white chocolate chips.",
      img:"https://images.unsplash.com/photo-1634188023615-7e08901193b6?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"oatmeal-raisin", name:"Oatmeal Raisin", price:190, popular:true,
      desc:"Chewy rolled oats, warm cinnamon, and plump raisins.",
      img:"https://images.unsplash.com/photo-1661416958404-8636ca761bcd?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"peanut-butter", name:"Peanut Butter Crunch", price:210, popular:false,
      desc:"Roasted peanut butter dough finished with sea salt.",
      img:"https://images.unsplash.com/photo-1731958508732-7bb67907fbfb?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"white-choc-macadamia", name:"White Choc Macadamia", price:250, popular:false,
      desc:"Buttery dough studded with macadamia and white chocolate.",
      img:"https://images.unsplash.com/photo-1571165841024-2ce92069301d?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"butter-sugar", name:"Butter Sugar Cookies", price:180, popular:false,
      desc:"Our classic Guntur-style butter cookies — simple and buttery.",
      img:"https://images.unsplash.com/photo-1634188023615-7e08901193b6?fm=jpg&q=70&w=700&auto=format&fit=crop" },
    { id:"snickerdoodle", name:"Snickerdoodle", price:190, popular:false,
      desc:"Soft-baked and rolled in warm cinnamon sugar.",
      img:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?fm=jpg&q=70&w=700&auto=format&fit=crop" }
  ];

  var WHATSAPP_NUMBER = "919704341111";

  function formatINR(n){ return "₹" + n.toLocaleString('en-IN'); }

  function cardHTML(p, index){
    var delay = ((index % 4) * 0.1).toFixed(1);
    return (
      '<div class="card reveal reveal-stagger" style="--reveal-delay:'+delay+'s">' +
        '<div class="card-img">' +
          (p.popular ? '<div class="stamp">Popular<br>Pick</div>' : '') +
          '<img src="'+p.img+'" alt="'+p.name+'" loading="lazy">' +
        '</div>' +
        '<div class="card-body">' +
          '<h3>'+p.name+'</h3>' +
          '<p>'+p.desc+'</p>' +
          '<div class="card-foot">' +
            '<span class="price">'+formatINR(p.price)+'</span>' +
            '<button class="add-btn" data-id="'+p.id+'">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>' +
              '<span class="add-label">Add</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  var popularGrid = document.getElementById('popularGrid');
  var allGrid = document.getElementById('allGrid');
  popularGrid.innerHTML = PRODUCTS.filter(function(p){return p.popular;}).map(cardHTML).join('');
  allGrid.innerHTML = PRODUCTS.map(cardHTML).join('');

  /* ---------------- CART STATE ---------------- */
  var cart = {};
  try{
    var saved = localStorage.getItem('cc_cart');
    if(saved) cart = JSON.parse(saved) || {};
  }catch(e){ cart = {}; }

  function saveCart(){
    try{ localStorage.setItem('cc_cart', JSON.stringify(cart)); }catch(e){}
  }

  function productById(id){
    for(var i=0;i<PRODUCTS.length;i++){ if(PRODUCTS[i].id===id) return PRODUCTS[i]; }
    return null;
  }

  function cartCount(){
    var c = 0;
    for(var k in cart){ c += cart[k]; }
    return c;
  }

  function cartTotal(){
    var t = 0;
    for(var k in cart){
      var p = productById(k);
      if(p) t += p.price * cart[k];
    }
    return t;
  }

  function updateCartCount(){
    document.getElementById('cartCount').textContent = cartCount();
  }

  function renderCart(){
    var body = document.getElementById('cartItemsBody');
    var ids = Object.keys(cart).filter(function(k){ return cart[k] > 0; });

    if(ids.length === 0){
      body.innerHTML = '<div class="cart-empty">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
        '<p>Your box is empty.<br>Add a few cookies to get started.</p></div>';
      document.getElementById('checkoutBtn').disabled = true;
    } else {
      body.innerHTML = ids.map(function(id){
        var p = productById(id);
        var qty = cart[id];
        return (
          '<div class="cart-item" data-id="'+id+'">' +
            '<img src="'+p.img+'" alt="'+p.name+'">' +
            '<div class="ci-info">' +
              '<h4>'+p.name+'</h4>' +
              '<div class="ci-row">' +
                '<div class="qty-ctrl">' +
                  '<button class="qty-minus" aria-label="Decrease quantity">−</button>' +
                  '<span>'+qty+'</span>' +
                  '<button class="qty-plus" aria-label="Increase quantity">+</button>' +
                '</div>' +
                '<span class="ci-price">'+formatINR(p.price*qty)+'</span>' +
              '</div>' +
              '<a class="ci-remove" href="#">Remove</a>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      document.getElementById('checkoutBtn').disabled = false;
    }

    var total = cartTotal();
    document.getElementById('subtotalVal').textContent = formatINR(total);
    document.getElementById('totalVal').textContent = formatINR(total);
    document.getElementById('totalVal2').textContent = formatINR(total);
    updateCartCount();
  }

  function addToCart(id, btn){
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    if(btn){
      var label = btn.querySelector('.add-label');
      btn.classList.add('added');
      if(label) label.textContent = 'Added ✓';
      setTimeout(function(){
        btn.classList.remove('added');
        if(label) label.textContent = 'Add';
      }, 1100);
    }
  }

  document.addEventListener('click', function(e){
    var addBtn = e.target.closest('.add-btn');
    if(addBtn){ addToCart(addBtn.getAttribute('data-id'), addBtn); return; }

    var plus = e.target.closest('.qty-plus');
    if(plus){
      var id1 = plus.closest('.cart-item').getAttribute('data-id');
      cart[id1] = (cart[id1] || 0) + 1;
      saveCart(); renderCart(); return;
    }
    var minus = e.target.closest('.qty-minus');
    if(minus){
      var id2 = minus.closest('.cart-item').getAttribute('data-id');
      cart[id2] = Math.max(0, (cart[id2] || 0) - 1);
      if(cart[id2] === 0) delete cart[id2];
      saveCart(); renderCart(); return;
    }
    var remove = e.target.closest('.ci-remove');
    if(remove){
      e.preventDefault();
      var id3 = remove.closest('.cart-item').getAttribute('data-id');
      delete cart[id3];
      saveCart(); renderCart(); return;
    }
  });

  /* ---------------- DRAWER NAV ---------------- */
  var overlay = document.getElementById('overlay');
  var drawer = document.getElementById('drawer');
  var stepCart = document.getElementById('stepCart');
  var stepDetails = document.getElementById('stepDetails');
  var stepSuccess = document.getElementById('stepSuccess');

  function showStep(step){
    [stepCart, stepDetails, stepSuccess].forEach(function(s){ s.classList.remove('active'); s.style.display='none'; });
    step.classList.add('active');
    step.style.display = 'flex';
  }

  function openDrawer(){
    renderCart();
    showStep(stepCart);
    overlay.classList.add('open');
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(){
    overlay.classList.remove('open');
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('cartOpenBtn').addEventListener('click', openDrawer);
  overlay.addEventListener('click', closeDrawer);
  ['closeCart1','closeCart2','closeCart3'].forEach(function(id){
    document.getElementById(id).addEventListener('click', closeDrawer);
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeDrawer();
  });

  document.getElementById('checkoutBtn').addEventListener('click', function(){
    if(cartCount() === 0) return;
    showStep(stepDetails);
  });
  document.getElementById('backToCart').addEventListener('click', function(){
    showStep(stepCart);
  });
  document.getElementById('newOrderBtn').addEventListener('click', function(){
    cart = {};
    saveCart();
    renderCart();
    document.getElementById('orderForm').reset();
    showStep(stepCart);
  });

  /* ---------------- ORDER SUBMISSION ---------------- */
  function validateForm(){
    var fields = [
      { el: document.getElementById('custName'), test: function(v){ return v.trim().length > 1; } },
      { el: document.getElementById('custPhone'), test: function(v){ return /^[6-9]\d{9}$/.test(v.trim().replace(/\D/g,'').slice(-10)); } },
      { el: document.getElementById('custAddress'), test: function(v){ return v.trim().length > 5; } },
      { el: document.getElementById('custCity'), test: function(v){ return v.trim().length > 1; } },
      { el: document.getElementById('custPin'), test: function(v){ return /^\d{5,6}$/.test(v.trim()); } }
    ];
    var valid = true;
    fields.forEach(function(f){
      var ok = f.test(f.el.value);
      var errEl = f.el.parentElement.querySelector('.error-msg');
      if(!ok){
        f.el.classList.add('field-error');
        if(errEl) errEl.style.display = 'block';
        valid = false;
      } else {
        f.el.classList.remove('field-error');
        if(errEl) errEl.style.display = 'none';
      }
    });
    return valid;
  }

  function generateOrderId(){
    var d = new Date();
    var pad = function(n){ return n < 10 ? '0'+n : ''+n; };
    var datePart = '' + d.getFullYear() + pad(d.getMonth()+1) + pad(d.getDate());
    var randPart = Math.random().toString(36).slice(2,6).toUpperCase();
    return 'CC-' + datePart + '-' + randPart;
  }

  document.getElementById('placeOrderBtn').addEventListener('click', function(){
    if(cartCount() === 0){ showStep(stepCart); return; }
    if(!validateForm()) return;

    var name = document.getElementById('custName').value.trim();
    var phone = document.getElementById('custPhone').value.trim();
    var address = document.getElementById('custAddress').value.trim();
    var city = document.getElementById('custCity').value.trim();
    var pin = document.getElementById('custPin').value.trim();
    var notes = document.getElementById('custNotes').value.trim();

    var orderId = generateOrderId();
    var ids = Object.keys(cart).filter(function(k){ return cart[k] > 0; });

    var lines = [];
    lines.push('🍪 *New Order – Cookies Castle*');
    lines.push('Order ID: ' + orderId);
    lines.push('');
    lines.push('*Items:*');
    ids.forEach(function(id, i){
      var p = productById(id);
      var qty = cart[id];
      lines.push((i+1) + '. ' + p.name + ' x' + qty + ' = ' + formatINR(p.price*qty));
    });
    lines.push('');
    lines.push('*Total: ' + formatINR(cartTotal()) + '*');
    lines.push('');
    lines.push('*Customer Details:*');
    lines.push('Name: ' + name);
    lines.push('Phone: ' + phone);
    lines.push('Address: ' + address);
    lines.push('City: ' + city + ' - ' + pin);
    if(notes) lines.push('Notes: ' + notes);
    lines.push('');
    lines.push('Please confirm my order. Thank you!');

    var message = encodeURIComponent(lines.join('\n'));
    var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + message;

    window.open(waUrl, '_blank', 'noopener');

    document.getElementById('orderIdDisplay').textContent = orderId;
    showStep(stepSuccess);

    cart = {};
    saveCart();
  });

  /* ---------------- HERO CAROUSEL (auto-only, every 3s) ---------------- */
  var slides = document.querySelectorAll('.slide');
  var current = 0;
  var timer;

  var slideContent = [
    { tag:"Small-batch bakery · Guntur, AP", h:"Baked fresh. Boxed with love.", p:"Handmade cookies rolled, baked and packed in small batches — ordered in a tap, confirmed on WhatsApp." },
    { tag:"This week's bestseller", h:"Choco chip, the way it should taste.", p:"Crisp golden edges, a soft chewy centre, and real chocolate in every bite." },
    { tag:"Order for any occasion", h:"Gift boxes, tea-time treats, celebrations.", p:"Mix your own box of flavours — we'll pack it fresh and deliver it warm from the oven." }
  ];

  function updateHeroText(i){
    var c = slideContent[i];
    document.querySelector('.hero-tag').textContent = c.tag;
    document.getElementById('heroHeadline').textContent = c.h;
    document.getElementById('heroSub').textContent = c.p;
  }

  function goToSlide(i){
    slides[current].classList.remove('active');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('active');
    updateHeroText(current);
  }

  function startAutoplay(){
    clearInterval(timer);
    timer = setInterval(function(){ goToSlide(current + 1); }, 3000);
  }

  startAutoplay();

  /* ---------------- MOBILE NAV ---------------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', function(){
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ navLinks.classList.remove('open'); });
  });

  /* ---------------- SCROLL REVEAL (fade-up) ---------------- */
  function initScrollReveal(){
    var revealEls = document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window)){
      revealEls.forEach(function(el){ el.classList.add('in-view'); });
      return;
    }
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function(el){ observer.observe(el); });
  }

  /* ---------------- ABOUT STATS COUNT-UP (0 to actual value) ---------------- */
  function animateCounter(el){
    var target = parseInt(el.getAttribute('data-target'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1400;
    var startTime = null;

    function step(ts){
      if(startTime === null) startTime = ts;
      var progress = Math.min((ts - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      var current = Math.floor(eased * target);
      el.textContent = current + suffix;
      if(progress < 1){
        requestAnimationFrame(step);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  function initStatCounters(){
    var statEls = document.querySelectorAll('.about-stats strong[data-target]');
    if(statEls.length === 0) return;
    if(!('IntersectionObserver' in window)){
      statEls.forEach(animateCounter);
      return;
    }
    var counted = false;
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting && !counted){
          counted = true;
          statEls.forEach(animateCounter);
          observer.disconnect();
        }
      });
    }, { threshold: 0.4 });
    observer.observe(document.querySelector('.about-stats'));
  }

  /* ---------------- SCROLL TO TOP BUTTON ---------------- */
  function initScrollTopBtn(){
    var btn = document.getElementById('scrollTopBtn');
    if(!btn) return;
    window.addEventListener('scroll', function(){
      if(window.scrollY > 420){
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    });
    btn.addEventListener('click', function(){
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  initScrollReveal();
  initStatCounters();
  initScrollTopBtn();

  /* ---------------- INIT ---------------- */
  renderCart();
})();