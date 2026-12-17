# Akash Pawar (`@0xVeera`) — Personal Portfolio

Clean, zero-build-step portfolio built with semantic HTML5, CSS3, and vanilla JavaScript — ready for **GitHub Pages**, **Namecheap custom domain**, and future **subdomain expansion** (`blog.*`, `research.*`, `tools.*`).

## Files
- `index.html` — Main portfolio & hub page
- `styles.css` — Light/Dark responsive styles
- `script.js` — Theme toggle, mobile nav, copy email, active scroll highlight
- `resume.html` — Print/PDF-ready resume
- `404.html` — Custom GitHub Pages 404 page
- `favicon.svg` — `0xV` monogram favicon

---

## Deploying Root Portfolio to GitHub Pages + Namecheap

### Step 1: Push to GitHub
Create a public repository named `akash-pawar.github.io`, then run:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/akash-pawar/akash-pawar.github.io.git
git push -u origin main
```

### Step 2: Configure Root DNS in Namecheap
Log in to **Namecheap → Domain List → Manage → Advanced DNS**, remove any default parking `CNAME` or `URL Redirect` records, and add:

#### `A` Records (for apex domain e.g. `yourdomain.com`)
| Type | Host | Value | TTL |
|------|------|-------|-----|
| A Record | `@` | `185.199.108.153` | Automatic |
| A Record | `@` | `185.199.109.153` | Automatic |
| A Record | `@` | `185.199.110.153` | Automatic |
| A Record | `@` | `185.199.111.153` | Automatic |

#### `CNAME` Record (for `www.yourdomain.com`)
| Type | Host | Value | TTL |
|------|------|-------|-----|
| CNAME Record | `www` | `akash-pawar.github.io.` | Automatic |

*(Optional `AAAA` records for IPv6: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` with Host `@`.)*

### Step 3: Enable GitHub Pages & Custom Domain
1. Open your GitHub repository → **Settings → Pages**.
2. Set **Source** to **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
3. Under **Custom domain**, enter your apex domain (e.g. `yourdomain.com`) and click **Save**.
4. Wait for DNS propagation, then enable **Enforce HTTPS**.

---

## Future Subdomain Architecture (`blog.*`, `research.*`, `tools.*`)

GitHub Pages lets each repository serve its own custom subdomain for free (or you can point any subdomain to Vercel / Cloudflare Pages / Fly.io if a security product needs a backend).

| Subdomain | Purpose | Hosting Target | Namecheap DNS Record |
|-----------|---------|----------------|----------------------|
| `@` & `www` | Main Portfolio Hub | Repo `akash-pawar.github.io` | `A` records (`185.199.108-111.153`) + `www` `CNAME` → `akash-pawar.github.io.` |
| `blog` | Security Blogs (Hugo / Astro / Hashnode) | Separate repo (e.g. `akash-pawar/blog`) | `CNAME` Host `blog` → `akash-pawar.github.io.` |
| `research` | Advisories, PoCs & AI Red Teaming | Separate repo (e.g. `akash-pawar/research`) | `CNAME` Host `research` → `akash-pawar.github.io.` |
| `tools` | Security Products / SaaS / Utilities | GitHub Pages (static) or Vercel / Cloudflare | `CNAME` Host `tools` → `akash-pawar.github.io.` *(or platform target)* |

### Subdomain Security Checklist (Preventing Subdomain Takeover)
1. **Claim First, Point DNS Second:** Always create the target repository (or Vercel/Cloudflare project) and verify/bind the custom domain **before** or **immediately after** adding the `CNAME` record in Namecheap. Never leave dangling `CNAME` records for unused subdomains.
2. **Verify Your Domain on GitHub:** In **GitHub Profile → Settings → Pages → Verified domains**, verify `yourdomain.com` via TXT record so nobody else on GitHub can claim any of your subdomains.
3. **Update Live Links Gradually:** Once a subdomain is live with HTTPS enforced, link your live `https://tools.<domain>`, `https://research.<domain>`, and `https://blog.<domain>` URLs in the `#research` section of `index.html`.
