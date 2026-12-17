# ZainabPCB SEO Roadmap — 90 Din

Yeh roadmap audit mein mili hui gaps ko priority ke saath complete karne ke liye hai. Is ka maqsad sirf pages ya keywords ki tadaad barhana nahi, balkeh relevant Lahore customers se genuine calls aur WhatsApp enquiries hasil karna hai.

## Pehla faisla: business ki services confirm karein

Website aur owner confirmation ke mutabiq is waqt yeh offers hain:

- Hybrid solar inverter PCB repair
- Inverter AC PCB repair
- PCB repair training, Lahore aur online

Owner confirmation: fridge-kit PCB repair abhi offer nahi hoti, is liye website se is ka claim remove kiya gaya hai. Repairs Lahore mein hoti hain; courses Lahore mein in-person aur Pakistan/overseas students ke liye online bhi available hain.

## SEO Progress Checklist

Har task ko tabhi `[x]` karein jab woh verify ho. Har roadmap step ke baad isi checklist ko update karte jayenge.

### Step 1 — Business aur measurement ki bunyaad: **In progress**

**Complete**

- [x] Owner ne current offers confirm kiye: hybrid inverter PCB repair aur inverter AC PCB repair.
- [x] Repair coverage Lahore confirm; training Lahore mein in-person aur Pakistan/overseas students ke liye online confirm.
- [x] Business name, address, aur phone number current code se owner ne verify kiye.
- [x] Fridge-kit repair offer nahi hoti; website ke public claims/metadata se remove ki, production build pass kiya, aur code GitHub `main` par verify kiya.
- [x] Primary enquiry types identify kiye: repair calls/WhatsApp aur course enquiries.
- [x] Owner ne existing coordinates-based Google Maps link rehne dene ko kaha; replacement nahi kiya.

**Pending**

- [ ] Search Console property pehle verified thi, lekin 17 Dec 2026 ko owner ke checked account mein `zainabpcb.com` nazar nahi aayi; sahi Google account/access confirm karein.
- [ ] Search Console mein `https://zainabpcb.com/sitemap.xml` ka status check karein; agar submit nahi ya error ho to submit/fix karke Success verify karein.
- [ ] Search Console se available 3-month baseline export karein; agar pehle ka data nahi hai to tracking start date record karein.
- [ ] Owner ne GA4 ke bajaye manual monthly lead counts choose kiye; 17 Dec 2026 se repair/course calls, WhatsApp aur forms ki ginti shuru karein.

### Step 2 — Technical SEO health: **In progress; mobile lab baseline recorded**

**Complete**

- [x] Sitemap mein listed tamam 12 live URLs `200` return karte hain; test kiya hua non-existent URL `404` return karta hai.
- [x] HTTP ko HTTPS, `www` ko non-`www`, aur `/services` ko `/services/` par redirect hote verify kiya.
- [x] Live `robots.txt` aur sitemap `200` return karte hain; current sitemap mein 12 URLs hain aur `robots.txt` crawling allow karta hai.
- [x] Har generated page ka title, description, canonical aur LocalBusiness JSON-LD validate kiya. Schema.org validator par live homepage ke LocalBusiness markup mein 0 errors aur 0 warnings mile.
- [x] 390px mobile viewport par Home, Services aur Contact check kiye: horizontal overflow nahi, har page par ek H1.
- [x] 10 bari active images ke WebP versions banaye aur references update kiye; originals rakhe. In images ka total size 20.67 MiB se 1.74 MiB hua (taqreeban 91.6% kam).
- [x] `npm run build` pass hua.
- [x] 17 Dec 2026 ko PageSpeed Insights se mobile Lighthouse baseline record kiya. Har URL par ek run hua; Lighthouse 13.8, emulated Moto G Power aur slow 4G.

| Page | Performance | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 100 | 0.9 s | 0.9 s | 10 ms | 0 | 1.0 s |
| `/services/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/contact/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/courses/hybrid/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/courses/ac-pcb/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/hybrid-inverter-pcb-repair/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/inverter-ac-pcb-repair/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |
| `/blog/hybrid-inverter-pcb-fault-signs/` | 100 | 0.9 s | 0.9 s | 0 ms | 0 | 0.9 s |

Yeh single-run lab results hain; reports mein real-user field data `No Data` tha. Pehle 5 pages ka baseline 17 Dec 2026 ko aur naye 3 pages ka mobile test bhi 17 Dec 2026 ko hua. PSI ne image delivery, caching, render-blocking requests aur unused JavaScript ke possible improvements bhi dikhaye. Estimated savings ko guaranteed improvement na samjhein.

**Pending**

- [ ] CrUX field data available nahi tha, is liye real-user Core Web Vitals aur INP confirm nahi hue. Traffic data available hone par dobara check karein; lab metrics ko field pass na samjhein.
- [x] Commit `55fe97c` `main` par push/deploy hone ke baad live Home, About, Services, aur Gallery pages `200` return karte aur tamam 10 WebP assets `image/webp` ke saath `200` serve hote verify kiye.

### Step 3 — Keyword research aur content map: **In progress**

**Complete**

- [x] Confirmed offers aur equal repair/course priority ke mutabiq draft keyword-to-page map banaya in [SEO_KEYWORD_MAP.md](./SEO_KEYWORD_MAP.md).
- [x] Unoffered services aur Pakistan-wide repair claims ko draft se exclude kiya.
- [x] Owner ne draft keyword map approve kiya.
- [x] Online PCB training intent ko Home/Courses titles, copy aur FAQ mein naturally strengthen kiya; Google rankings abhi verify nahi huin.

**Pending**

- [ ] Owner ke paas Google Ads/Keyword Planner access nahi aur Search Console property current account mein nazar nahi aayi; search volume/competition abhi validate nahi ho sakti. Access ya reliable query data milne par map update karein; volume numbers andazay se na likhein.

### Step 4 — Dedicated repair landing pages: **Complete; live verified**

**Complete**

- [x] Single-phase hybrid inverter PCB repair aur inverter AC PCB repair ke alag Lahore-focused pages banaye.
- [x] Dono pages ke route, title, description, canonical generation, sitemap entries aur `/services/` se internal links add kiye.
- [x] Har page par service-specific FAQs, call/WhatsApp CTAs, contact/service links, aur related course links add kiye.
- [x] Repair coverage Lahore tak rakhi; hybrid inverter scope single-phase tak wazeh ki; unconfirmed prices, warranty, supported brands, ya turnaround promises nahi kiye.
- [x] `npm run build` pass hua. Dono pages ka local 390px mobile check pass: ek H1, no horizontal overflow, 4 FAQs aur phone/WhatsApp CTAs ke valid destinations.
- [x] Live URLs `200` return karte hain; dono page titles aur canonical URLs verify kiye, aur live sitemap mein dono entries maujood hain.

### Baqi roadmap steps

- **Step 1 — In progress:** Search Console access, sitemap status aur baseline pending; owner manual lead counting choose kar chuka hai.
- **Step 2 — In progress:** technical checks, deployment aur mobile lab baseline verify ho gaye; real-user Core Web Vitals data pending.
- **Step 3 — In progress:** draft map approve ho gaya; Keyword Planner access/query metrics pending.
- **Step 4 — Complete:** do repair landing pages live, sitemap mein listed, aur title/canonical ke saath verify kiye.
- **Step 5 — In progress:** safety-led article aur website profile link live verify; Google Business Profile cleanup aur owner-provided proof pending.
- **Step 6 — In progress:** public URL/performance checks complete; Search Console data aur manual lead counts pending.

### Step 5 — Local trust aur supporting content: **In progress; article live verified**

**Complete**

- [x] Training FAQs aur repair FAQs alag rakhe; repair FAQs dedicated repair pages par hain.
- [x] Hybrid inverter PCB fault signs par safety-led article draft banaya; DIY board testing steps ya har symptom ko PCB fault qarar nahi diya.
- [x] Article ka route, metadata, canonical generation, sitemap entry, aur hybrid repair page se internal link add kiya.
- [x] Website footer ka Google Business Profile link coordinates-based Maps search ki bajaye profile URL par set kiya.

**Pending**

- [ ] Owner/technician article content review aur approval kare.
- [x] Owner ne confirm kiya ke UPS repair listing mein thi aur remove kar di; Fridge Kit repair listing mein nahi thi.
- [x] Owner ne Google Business Profile ka business name, address, phone, hours, offered services, website link, aur map pin sahi hone ki tasdeeq ki.
- [ ] Listing ki category `Electronics repair shop` hai; owner ko abhi is category ke sahi hone ka yaqeen nahi, is liye change se pehle suitability confirm karein.
- [ ] Public listing par UPS removal aur owner-confirmed details dobara verify karein; Google profile share URL ne pehle Google Search par redirect kiya tha, is liye public verification abhi mumkin nahi hui.
- [x] Owner ke mutabiq asli repair/workshop photos aur ijazat ke saath genuine repair-customer review maujood hain.
- [ ] Photos upload aur review ka exact text/permission receive karke publish karne se pehle verify karein. Existing student feedback ko repair testimonial ke taur par use na karein.
- [x] Production par article `200`, title/canonical, sitemap entry, aur footer ka Google Business Profile URL verify kiya.

**Abhi ka next action:** Google par UPS removal public taur par dobara verify karna; asli repair/workshop photos aur permitted repair-customer reviews ke liye owner input lena. Measurement ke liye Search Console/GA4 ke aggregate exports share karein; Step 1 ka sitemap status, Step 2 ka field data, aur Step 3 ke keyword metrics abhi pending hain.

### Step 6 — Measurement aur iteration: **In progress**

**Complete**

- [x] `main` par Step 5 deployment verify ki; article live hai aur sitemap mein listed hai.
- [x] Live sitemap ke tamam 12 URLs `200` return karte hain; `robots.txt` sitemap declare karta hai aur crawling allow karta hai.
- [x] Dono repair pages aur article ke live title, description, aur canonical verify kiye.
- [x] 17 Dec 2026 ko mobile PSI par naye 3 pages ka Performance score `100`, FCP/LCP `0.9 s`, TBT `0 ms`, CLS `0`, Speed Index `0.9 s` record kiya.
- [x] PSI par in 3 pages ka CrUX field data `No Data` tha; lab score ko real-user Core Web Vitals pass nahi samjha.

**Pending**

- [ ] Search Console mein sitemap submission/status, indexed pages, aur indexing issues owner account se verify karein.
- [ ] Search Console se pichlay 90 din ke page/query clicks, impressions, CTR aur average position ka aggregate export dein; property current checked account mein nazar nahi aayi.
- [ ] GA4/GTM implementation nahi mili; owner ne manual counts choose kiye hain. 17 Dec 2026 se aggregate lead counts record karein, bina customer details ke.
- [ ] Data milne par indexing, queries, CTR aur enquiry conversion ke mutabiq aglay 90 din ki priorities tay karein.

| Period | Repair calls | Repair WhatsApp | Repair forms | Course calls | Course WhatsApp | Course forms |
|---|---:|---:|---:|---:|---:|---:|
| 17–31 Dec 2026 |  |  |  |  |  |  |

**Abhi ka next action:** Sahi Google account se Search Console access dhoondhein; photos aur permitted review content bhejein; technician article review kare; manual lead counts shuru karein. Passwords ya customer-identifying information share na karein.

## 90 din ka plan

| Muddat | Focus | Is phase ke end par kya complete hona chahiye |
|---|---|---|
| Din 1–7 | Business aur measurement ki bunyaad | Services, service area, primary conversions, Google Search Console aur baseline confirm |
| Din 8–14 | Technical SEO audit/fixes | Sitemap, crawl/index status, HTTPS, mobile, 404/redirect aur schema checks documented |
| Din 15–30 | Keyword map aur page plan | Relevant keywords existing ya approved pages ke saath mapped; page briefs approved |
| Din 31–60 | High-priority pages aur local SEO | Do confirmed repair offerings ke dedicated landing pages; metadata, content aur internal links complete |
| Din 61–75 | Helpful content aur trust | FAQs, real photos/testimonials, pehla support article aur profile improvements |
| Din 76–90 | Measurement aur iteration | Indexing/technical checks repeat; performance baseline se compare; aglay 90 din ki priorities tay |

---

## Din 1–7: Pehle business aur measurement clear karein

### Kaam

1. Owner se likhit taur par confirm karein:
   - Kaun si services abhi offer hoti hain?
   - Kya repairs sirf Lahore mein hoti hain ya Pakistan bhar se courier bhi accept hota hai?
   - Training in-person, online, ya dono formats mein available hai?
   - Business ka exact naam, address, phone, timing, aur WhatsApp number kya hain?
2. Website ke do distinct customer goals define karein:
   - Repair customer: call, WhatsApp, ya repair enquiry.
   - Student: course/admission enquiry.
3. Google Search Console property verify karein; sitemap submit karein.
4. Agar GA4 istemal karna hai, to phone-click, WhatsApp-click, aur enquiry submissions ke events configure karein.
5. Agar pehle se Search Console data hai, to pichlay 3 mahine ke clicks, impressions, CTR, average position, queries, aur indexed pages ka baseline export karein. Naya setup ho to start date note karein; pehle se data na hone par performance ka daawa na karein.

### Completion check

- Confirmed-services list aur service area owner-approved ho.
- Search Console verified ho aur sitemap submit kiya gaya ho.
- Repair aur training enquiries ko alag identify kiya ja sakay.
- Existing SEO-related local code changes deploy hue hain ya nahi, release se pehle confirm ho.

## Din 8–14: Technical SEO health

### Kaam

1. Har live URL ka status check karein: sahi page 200 return kare, missing URL 404 de.
2. Verify karein ke HTTP se HTTPS aur trailing-slash URL variants canonical URL par sahi pohanchte hain; zaroorat par redirects configure karein.
3. `robots.txt` aur XML sitemap check karein:
   - Sitemap mein sirf canonical, index karne layak URLs hon.
   - Har naya SEO landing page sitemap mein shamil ho.
   - Sitemap mein purane, duplicate, ya 404 URLs na hon.
4. Mobile par Home, Services, Contact aur course pages check karein: text, navigation, tap targets, images, forms, phone aur WhatsApp links.
5. PageSpeed Insights/Lighthouse se mobile performance baseline lein; pehle sab se slow ya bari images optimize karein.
6. Existing LocalBusiness structured data ko Schema Markup Validator se check karein. Business name, phone, address, map, aur service-area details owner se verify karwayein.
7. Page titles/descriptions, H1, canonical, images ke alt text, aur page ke actual content ka sample check karein.

### Completion check

- Technical issues ki prioritized list ho: blocker, high, normal.
- Critical crawl, HTTPS, broken URL, ya mobile conversion issues fix ya ticket ho chuke hon.
- Sitemap mein sirf intended URLs hon.
- Live schema business ki verified information se match kare.

## Din 15–30: Keyword research aur content map

### Kaam

1. Supplied 40 keywords ko seedha publish plan na samjhein. Search Console queries, Keyword Planner, aur customer enquiries se Lahore ke liye relevant terms validate karein.
2. Pehle ek manageable set choose karein:
   - Har confirmed service ke 1 primary keyword.
   - Har service ke 2–4 relevant supporting phrases.
   - Training ke liye alag course-intent phrases.
3. Keywords ko intent aur page ke mutabiq map karein. Ek hi phrase ko multiple pages par target karke cannibalization na banayein.
4. Har proposed page ka brief banayein: customer ka sawal/need, service scope, Lahore/service-area details, proof/photos, FAQs, CTA, internal links, title, description, aur H1/H2 outline.
5. Existing routes ko bachayein. Naye URLs banane se pehle check karein ke koi existing route ya indexed URL same intent serve to nahi kar raha. URL change ho to 301 redirect aur sitemap update plan karein.

### Completion check

- Keyword-to-page spreadsheet approved ho.
- Har page ke primary keyword aur search intent ka faisla ho.
- Content facts aur service claims owner-approved hon.
- Volume aur competition ka record ho, ya “data unavailable” mark kiya gaya ho.

## Din 31–60: Pehle landing pages complete karein

### Priority

Pehle woh do repair offerings jo business owner ne confirm ki hain:

1. Hybrid Solar Inverter PCB Repair — misaali path: `/hybrid-inverter-pcb-repair/`
2. Inverter AC PCB Repair — misaali path: `/inverter-ac-pcb-repair/`

Paths examples hain; existing URLs aur deployment behavior check karke final karein.

### Har page mein shamil karein

- Unique, descriptive title, meta description, aur ek clear H1.
- Original explanation: service kis cheez ke liye hai, diagnosis/repair ka process, limitations, aur customer ko kya tayyari karni chahiye.
- Sirf verified Lahore service-area aur turnaround/warranty claims.
- Real repair/workshop image aur descriptive alt text.
- Relevant FAQs aur answers; FAQ content ko search-result feature ki guarantee na samjhein.
- Phone/WhatsApp CTA aur Contact page link.
- Services index, related service, aur relevant training page se internal links.
- Unique canonical URL; route, metadata, generated static HTML, aur sitemap sab mein consistency.

600–1,000 words ko fixed requirement na samjhein. Page utna hi lamba ho jitna customer ke sawalat ka useful aur original jawab dene ke liye zaroori hai.

### Additional pages

UPS, solar installation, batteries, ya net metering landing pages sirf owner confirmation ke baad banayein. Agar service offer nahi hoti to keyword ke liye page na banayein.

### Completion check

- Dono pages live hon aur mobile par sahi render hon.
- Har page ka unique metadata, H1, canonical, CTA aur useful original copy ho.
- Navigation/internal links, static HTML generation, aur sitemap updated hon.
- Build pass ho aur deployed URLs manually verify hon.

## Din 61–75: Local trust aur supporting content

### Kaam

1. Google Business Profile ka business name, address, phone, hours, categories, service list, website link, aur map pin verify karein. Sirf sahi categories/services select karein.
2. Profile par real workshop aur repair work ki current photos add karein.
3. Har completed repair ke baad customer se neutral, genuine review ki request karein. Review ke badlay discount ya fabricated review na dein.
4. Repair pages ke liye waqai repair customers ke testimonials jama karein. Student feedback ko repair review ke taur par present na karein.
5. Website FAQ ko training aur repair topics mein alag karein; repair FAQs ko mutaliqa repair page par rakhain.
6. Pehla helpful article publish karein, misal ke taur par “Solar Inverter PCB Faults: Diagnosis aur Repair Kab Zaroori Hai?” — sirf tab jab content technician ke tajurbe se verify ho. Is se relevant service page ko internal link dein.
7. Baad ke articles customer questions aur actual enquiries se select karein; pehle se banaye hue 10 topics ko bina research ke publish karna zaroori nahi.

### Completion check

- Google Business Profile aur website NAP details match hon.
- Photos asli hon; review process policy-compliant ho.
- Article original, reviewed, aur related service page se linked ho.

## Din 76–90: Results check aur next iteration

### Kaam

1. Search Console mein sitemap status, indexed pages, crawl/indexing errors, queries, clicks, impressions, CTR aur position dekhein.
2. GA4/lead log mein phone, WhatsApp aur form enquiries compare karein; irrelevant ya spam leads alag note karein.
3. High impressions aur low CTR wale pages ke title/description ko improve karein; high clicks magar low enquiries par page CTA aur service fit review karein.
4. PageSpeed/Lighthouse aur mobile conversion checks dobara chalayein.
5. Search Console mein nayi queries dikhain to keyword map update karein; kisi page ko sirf ranking fluctuation par foran rewrite na karein.
6. Agle 90 din ke liye sirf woh pages/articles prioritize karein jin ka business value, user need, aur service evidence clear ho.

### Report karne ke KPIs

- Indexed intended pages aur unresolved indexing issues.
- Organic clicks/impressions aur relevant Lahore queries.
- CTR/position ko context ke saath; yeh akelay business result nahi.
- Organic phone/WhatsApp/form enquiries.
- Qualified repair enquiries aur training enquiries alag alag.
- Mobile performance issues jo conversions ko rok rahe hon.

Pehle baseline hasil karein, phir realistic targets set karein. SEO traffic ya ranking ki guarantee nahi di ja sakti.

## Owner aur team responsibilities

| Role | Zimmedari |
|---|---|
| Business owner/technician | Services, coverage, facts, photos, business profile, aur claims approve karna |
| SEO/content | Keyword validation, keyword map, page briefs, useful content, monthly reporting |
| Developer | Routes, metadata, static page generation, sitemap, redirects, schema, mobile/technical fixes |

Chhoti team mein ek shakhs kai zimmedariyan le sakta hai, lekin service facts ka final approval business owner se hona chahiye.

## Is roadmap ke mutabiq pehla action

Owner se services aur coverage confirm karwayein; phir Search Console/property aur current deployment status verify karein. In dono ke baghair keyword-page map ya naye service claims finalize na karein.
