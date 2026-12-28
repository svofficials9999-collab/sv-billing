# SV Prime Billing

A billing app for small shops in India. It runs in the phone browser, works without internet, and keeps every bill on the phone itself.

Made by **D. Srinivas**.

Live app: https://svofficials9999-collab.github.io/sv-billing/

Free to use. You may run it in your own shop, change it for your shop, and pass it on to other shopkeepers free of charge. You may not sell it or rebrand it, and the credit line and the licence file must stay. The full terms are in [LICENSE](LICENSE).

---

## What it does

- **30 shop types** in six groups: kirana, provision and supermarket, dairy, fruit, vegetables, chicken and fish, bakery, sweets, restaurant, tea and juice, ice cream, pan shop, medical, optician, salon, cosmetics, hardware, electrical, paint, tiles and sanitary, fertiliser and seeds, cloth, footwear, stationery, gift and fancy, jewellery, mobile and recharge, electronics, auto spares, furniture.
- **Each type bills its own way.** Fruit and vegetables use a daily rate board and a weight keypad. Medical, cosmetics and fertiliser carry batch and expiry. Cloth and footwear carry size and colour. Tiles bill by square feet. Mobile and electronics carry a serial or IMEI.
- **Bills**: tap items, change quantity, give a discount, take cash, UPI or credit.
- **UPI QR on the bill**, made from the shop's own UPI ID typed in setup.
- **Khata**: customer credit, part payments, WhatsApp reminders.
- **Stock**: optional count per item, reduced by every bill, with a low stock alert on the home screen.
- **Expenses**: record the day's expenses and see the cash left after them.
- **Day end**: sales, cash / UPI / credit split, top items, full bill history for any day.
- **Print**: 58 mm and 80 mm thermal receipts, and A5 or A4 on a normal printer.
- **Backup**: one JSON file with everything, named with the shop and the date. Restore it on a new phone.
- **Offline**: installs to the home screen and keeps working with no internet.

## What it does not do

No GST invoices, no e-way bills, no multi-counter sync. Those are left out on purpose so the app stays simple.

## Run it

Open `index.html` in any browser. There is no build step, no server and no account.

To put it online yourself, host the folder on any static host (GitHub Pages, Netlify, a plain web server). It is plain HTML, CSS and JavaScript.

## Install it on a phone

1. Open the live link in Chrome on Android.
2. Tap the three dots, then **Add to Home screen** (or **Install app**).
3. Open it from the home screen like any other app.

On iPhone, open the link in Safari, tap Share, then **Add to Home Screen**.

## Where the data lives

Every bill, item and customer is stored in the phone's browser storage. Nothing is uploaded anywhere. Clearing the browser data deletes it, so keep a backup file now and then: **Settings → Backup to file**.

## Files

```
index.html               the app shell
assets/app.js            all screens and logic
assets/app.css           styling
assets/qr.js             QR code generator (qrcode-generator 1.4.4, MIT)
assets/fonts/            Noto Sans Telugu and Inter, self hosted
assets/icons/            app icons
manifest.webmanifest     install details
sw.js                    service worker for offline use
```

---

# తెలుగులో

## SV ప్రైమ్ బిల్లింగ్

భారతదేశంలోని చిన్న దుకాణాల కోసం బిల్లింగ్ యాప్. ఫోన్ బ్రౌజర్‌లో నడుస్తుంది, ఇంటర్నెట్ లేకుండా పనిచేస్తుంది, ప్రతి బిల్లు ఫోన్‌లోనే ఉంటుంది.

తయారు చేసినది **డి. శ్రీనివాస్**.

యాప్ లింక్: https://svofficials9999-collab.github.io/sv-billing/

ఉచితం. మీ దుకాణంలో వాడుకోవచ్చు, మీ కోసం మార్చుకోవచ్చు, ఇతర దుకాణదారులకు ఉచితంగా ఇవ్వవచ్చు. అమ్మకూడదు, పేరు మార్చకూడదు, క్రెడిట్ పంక్తి మరియు లైసెన్స్ ఫైల్ ఉండాలి. పూర్తి వివరాలు [LICENSE](LICENSE) ఫైల్‌లో.

## ఏమి చేస్తుంది

- **30 రకాల దుకాణాలు**, ఆరు గ్రూపుల్లో: కిరాణా, ప్రొవిజన్, పాల షాప్, పండ్లు, కూరగాయలు, చికెన్ మరియు చేపలు, బేకరీ, మిఠాయి, రెస్టారెంట్, టీ మరియు జ్యూస్, ఐస్ క్రీం, పాన్ షాప్, మెడికల్, కళ్లద్దాల షాప్, సెలూన్, కాస్మెటిక్స్, హార్డ్‌వేర్, ఎలక్ట్రికల్, పెయింట్, టైల్స్ మరియు సానిటరీ, ఎరువులు మరియు విత్తనాలు, బట్టలు, చెప్పులు, స్టేషనరీ, గిఫ్ట్ మరియు ఫ్యాన్సీ, బంగారు దుకాణం, మొబైల్ మరియు రీచార్జ్, ఎలక్ట్రానిక్స్, ఆటో స్పేర్ పార్ట్స్, ఫర్నిచర్.
- **ప్రతి రకానికి దాని బిల్లింగ్.** పండ్లు, కూరగాయలకు రోజు రేట్ల బోర్డు, బరువు కీప్యాడ్. మెడికల్, కాస్మెటిక్స్, ఎరువులకు బ్యాచ్ మరియు ఎక్స్‌పైరీ. బట్టలు, చెప్పులకు సైజు మరియు రంగు. టైల్స్‌కు చదరపు అడుగులు. మొబైల్, ఎలక్ట్రానిక్స్‌కు సీరియల్ నంబర్.
- **బిల్లులు**: వస్తువు మీద నొక్కండి, సంఖ్య మార్చండి, తగ్గింపు ఇవ్వండి, నగదు, యూపీఐ లేదా అప్పు తీసుకోండి.
- **బిల్లు మీద యూపీఐ క్యూర్**, మీరు సెటప్‌లో పెట్టిన మీ యూపీఐ ఐడీతోనే తయారవుతుంది.
- **అప్పుల పుస్తకం**: కస్టమర్ అప్పులు, పాక్షిక చెల్లింపులు, వాట్సాప్ రిమైండర్లు.
- **నిల్వ**: వస్తువుకు నిల్వ సంఖ్య పెట్టుకోవచ్చు, బిల్లు వేస్తే తగ్గుతుంది, నిల్వ తక్కువైతే హోమ్ స్క్రీన్‌లో కనిపిస్తుంది.
- **ఖర్చులు**: రోజు ఖర్చులు రాసుకోండి, ఖర్చుల తర్వాత మిగిలిన నగదు చూడండి.
- **రోజు ముగింపు**: అమ్మకాలు, నగదు / యూపీఐ / అప్పు విభజన, ఎక్కువ అమ్ముడైన వస్తువులు, ఏ రోజు బిల్లులైనా చూడవచ్చు.
- **ప్రింట్**: 58 మి.మీ మరియు 80 మి.మీ థర్మల్ రసీదులు, సాధారణ ప్రింటర్‌పై A5 లేదా A4.
- **బ్యాకప్**: దుకాణం పేరు, తేదీ ఉన్న ఒక JSON ఫైల్. కొత్త ఫోన్‌లో రీస్టోర్ చేసుకోవచ్చు.
- **ఇంటర్నెట్ లేకుండా**: హోమ్ స్క్రీన్‌కు ఇన్‌స్టాల్ అవుతుంది, నెట్ లేకపోయినా పనిచేస్తుంది.

## ఏమి చేయదు

జీఎస్‌టీ బిల్లులు, ఈ-వే బిల్లులు, ఒకటి కంటే ఎక్కువ కౌంటర్లు లేవు. యాప్ సులభంగా ఉండాలని అవి కావాలని వదిలేశాం.

## ఎలా నడపాలి

`index.html` ను ఏ బ్రౌజర్‌లోనైనా తెరవండి. బిల్డ్ లేదు, సర్వర్ లేదు, అకౌంట్ లేదు.

## ఫోన్‌లో ఎలా ఇన్‌స్టాల్ చేయాలి

1. Android Chrome లో యాప్ లింక్ తెరవండి.
2. మూడు చుక్కలు నొక్కి **Add to Home screen** (లేదా **Install app**) ఎంచుకోండి.
3. హోమ్ స్క్రీన్ నుంచి యాప్‌లా తెరవండి.

iPhone లో Safari లో లింక్ తెరిచి, Share నొక్కి, **Add to Home Screen** ఎంచుకోండి.

## డేటా ఎక్కడ ఉంటుంది

ప్రతి బిల్లు, వస్తువు, కస్టమర్ ఫోన్ బ్రౌజర్ స్టోరేజీలోనే ఉంటాయి. ఎక్కడికీ పంపబడవు. బ్రౌజర్ డేటా తొలగిస్తే అవి పోతాయి, అందుకే అప్పుడప్పుడు బ్యాకప్ ఫైల్ తీసుకోండి: **సెట్టింగ్స్ → ఫైల్‌గా బ్యాకప్**.

## లైసెన్స్

మా సొంత లైసెన్స్. వివరాలకు `LICENSE` ఫైల్ చూడండి.
