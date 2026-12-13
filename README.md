# Kpoppin USA website

## What's in this folder
| File | What it is |
|---|---|
| `index.html` | The page: 3D album hero, shop, Daily Pull, events, story, visit, FAQ |
| `config.js` | **The file you edit**: Shopify keys, drop countdown, reward, hours, demo products |
| `styles.css` | Look and feel (brand colors are at the top) |
| `app.js` | Shop, cart, Shopify checkout, Daily Pull |
| `vendor/` | three.js (3D engine, MIT license), bundled so the site never depends on a CDN |
| `index-v1.html` | The earlier single-page version, kept for reference |
| `README.md` | This guide |

## 1. Preview it
The 3D hero uses JavaScript modules, which browsers block when you double-click a local file.
Preview it on any web host (step 4) or from this folder with:

```
python3 -m http.server 8000
```
then open http://localhost:8000

## 2. Connect Shopify (turns on real products and checkout)
1. Shopify admin → **Sales channels** → add the free **Headless** channel.
2. Create a storefront and copy the **public Storefront API access token**.
3. Open `config.js` and fill in:
   ```js
   shopify: { domain: "your-store.myshopify.com", storefrontToken: "PASTE_PUBLIC_TOKEN", ... }
   ```
4. Reload the page. The demo catalog is replaced by your Shopify products. Checkout opens Shopify's secure checkout, so payments, taxes, shipping, local pickup, discount codes and order emails all run through Shopify.

Only use the **public Storefront token**. Never put an Admin API token in website files.

### How products get sorted into the category buttons
The site reads each product's **Product type** and **tags** in Shopify:
- Albums: type or tag contains `album`
- Photocards: `photocard`, `card` or `binder`
- Lightsticks: `lightstick`
- Anime: `anime`, `figure`, `keychain` or `plush`
- Kpoppin Merch: `shirt`, `tee`, `hoodie`, `tote` or `apparel`

Badges come from tags: `new`, `pre-order`, `exclusive`. Sold-out items show automatically.

### Turn on in-store pickup
Shopify admin → Settings → Shipping and delivery → **Local pickup** → enable it for the Orlando location.

## 3. Things to set in `config.js`
- `nextDrop`: the countdown title, date and note. Update it for every comeback.
- `binderReward`: the code and offer for completing the Daily Pull binder. Create a matching discount code in Shopify and tell staff about the in-store offer.
- `store`: phone, hours and social links.
- `newsletterEndpoint`: a Formspree or Mailchimp form URL to collect emails.

## 4. Go live
Drag this whole folder onto **Netlify Drop** (app.netlify.com/drop) or **Cloudflare Pages**, then connect the domain.
You can keep the Shopify store on `shop.yourdomain.com` or leave checkout on myshopify.com.
