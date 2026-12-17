/* ==========================================================================
   KPOPPIN USA: SITE SETTINGS
   This is the only file most people need to edit.
   ========================================================================== */
window.KPOPPIN = {

  /* ---- SHOPIFY -----------------------------------------------------------
     1. In Shopify admin, install the "Headless" sales channel (free).
     2. Create a storefront and copy its PUBLIC Storefront API access token.
     3. Paste your store domain and that token below.
     Leave them empty and the site runs on the demo catalog at the bottom.
     (The public Storefront token is designed to live in website code.
      Never paste an Admin API token here.)                                  */
  shopify: {
    domain: "kpoppinusa-store.myshopify.com",
    storefrontToken: "f6173c0dd66f9623eebaa8d00f6f978d",   // PUBLIC Storefront token (safe in site code)
    apiVersion: "2026-10",
    productsToLoad: 60
  },

  currency: "USD",
  freeShippingThreshold: 75,      // shown as a progress bar in the cart

  /* ---- NEXT DROP COUNTDOWN ---------------------------------------------- */
  nextDrop: {
    title: "Fall Comeback Pre-orders",
    date: "2026-12-05T10:00:00-05:00",   // ISO date with Orlando offset
    note: "In-store unboxing party 10 AM"
  },

  /* ---- DAILY PULL REWARD -------------------------------------------------
     Shown when a fan completes the 12-card binder. Make sure staff know it. */
  binderReward: {
    code: "BINDER-COMPLETE",
    text: "Show this screen in store for a free photocard pack, or use the code online for 10% off."
  },

  /* ---- STORE INFO -------------------------------------------------------- */
  store: {
    address: "1778 Sand Lake Rd, Orlando, FL 32809",
    phone: "+14079303203",
    // hours per weekday [open, close] in 24h; index 0 = Sunday
    hours: [[10,18],[10,18],[10,18],[10,18],[10,18],[10,19],[10,19]],
    instagram: "https://www.instagram.com/kpoppin.usa/",
    tiktok: "https://www.tiktok.com/@kpoppin.usa",
    facebook: "",                        // add the page URL when available
    ebay: "https://stores.ebay.com/ANIME-BENTO"
  },

  newsletterEndpoint: "",   // e.g. Formspree or Mailchimp form URL

  /* ---- DEMO CATALOG (used only when Shopify is not connected) ----------- */
  demoProducts: [
    { id:"d1",  title:"Mini Album: Random Version",     category:"albums",      price:22.99, hue:330, badge:"New",       variants:["Random","Ver. A","Ver. B","Ver. C"], desc:"Includes photobook, CD, random photocard, folded poster and sticker sheet." },
    { id:"d2",  title:"Full Album: Photobook Edition",  category:"albums",      price:29.99, hue:265, badge:"Pre-order", variants:["Photobook","Digipack"], desc:"Pre-order now and pick up at our in-store unboxing party on release day." },
    { id:"d3",  title:"Japanese Single: Limited",       category:"albums",      price:24.99, hue:195, variants:["Limited","Regular"], desc:"Imported Japanese release with exclusive inclusions." },
    { id:"d4",  title:"Official Lightstick",            category:"lightsticks", price:59.99, hue:290, badge:"Low stock", variants:["Standard"], desc:"Official, concert-ready lightstick with Bluetooth sync." },
    { id:"d5",  title:"Lightstick Pouch",               category:"lightsticks", price:14.99, hue:210, variants:["Pink","Black"], desc:"Padded carry pouch with strap for concert nights." },
    { id:"d6",  title:"Photocard Binder: 4 Pocket",     category:"photocards",  price:18.99, hue:85,  badge:"Fan fave", variants:["Lime","Lilac","Black"], desc:"A5 binder with 20 four-pocket sleeves. Trade-night essential." },
    { id:"d7",  title:"Toploader Pack (25)",            category:"photocards",  price:6.99,  hue:180, variants:["Clear"], desc:"Rigid 35pt toploaders sized for K-pop photocards." },
    { id:"d8",  title:"Mystery Photocard Pack",         category:"photocards",  price:9.99,  hue:345, badge:"New", variants:["Pack of 5"], desc:"Five random official photocards. Duplicates? Bring them to Trade Night." },
    { id:"d9",  title:"Anime Figure: Prize Series",     category:"anime",       price:34.99, hue:15,  variants:["Standard"], desc:"Licensed prize figure, approx. 18 cm, boxed." },
    { id:"d10", title:"Acrylic Keychain Blind Box",     category:"anime",       price:8.99,  hue:45,  variants:["Blind box"], desc:"One of eight acrylic keychains. Collect the set." },
    { id:"d11", title:"Kpoppin USA Logo Tee",           category:"apparel",     price:28.00, hue:330, badge:"Exclusive", variants:["S","M","L","XL","2XL"], desc:"Our own heavyweight tee. Only available at Kpoppin USA." },
    { id:"d12", title:"Kpoppin Tote: Trade Night",      category:"apparel",     price:19.00, hue:265, badge:"Exclusive", variants:["One size"], desc:"Canvas tote sized to fit binders, albums and a lightstick." },
    { id:"d13", title:"Korean Snack Variety Box",       category:"snacks",      price:24.99, hue:25,  badge:"New", variants:["Sweet","Spicy","Mixed"], desc:"A hand-picked mix of popular Korean chips, candy and treats." },
    { id:"d14", title:"Asian Drinks Sampler (6)",       category:"snacks",      price:14.99, hue:175, variants:["Pack of 6"], desc:"Six favorite drinks from Korea and Japan to try with friends." }
  ]
};
