/* ==========================================================================
   SV Prime Billing - one billing app for kirana, restaurant, pan shop and
   vegetable market. Offline first, data on the phone, JSON backup.
   ========================================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'svbilling.v1';
  var DEMO_KEY = 'svbilling.demo.v1';
  var demoMode = false;
  function storeKey() { return demoMode ? DEMO_KEY : STORE_KEY; }
  var APP_VERSION = '1.1.0';

  /* ---------------------------------------------------------------- types */
  var GROUPS = [
    { key: 'daily', en: 'Daily needs', te: 'రోజువారీ సరుకులు' },
    { key: 'food', en: 'Food & drink', te: 'ఫుడ్, డ్రింక్' },
    { key: 'health', en: 'Health & care', te: 'ఆరోగ్యం, అందం' },
    { key: 'build', en: 'Build & hardware', te: 'నిర్మాణం, హార్డ్‌వేర్' },
    { key: 'retail', en: 'Retail & fashion', te: 'రిటైల్, ఫ్యాషన్' },
    { key: 'trade', en: 'Electronics & auto', te: 'ఎలక్ట్రానిక్స్, ఆటో' }
  ];

  var TYPES = {
    kirana: {
      key: 'kirana', group: 'daily', icon: 'i-store', te: 'కిరాణా', en: 'Kirana',
      blurbEn: 'Grocery, general store', blurbTe: 'సరుకులు, జనరల్ స్టోర్',
      unit: 'pcs', fields: ['price', 'mrp', 'unit', 'code'], rateBoard: false,
      quick: ['Rice', 'Sugar', 'Oil', 'Milk', 'Atta', 'Dal', 'Tea powder', 'Soap'],
      prices: [52, 45, 145, 28, 48, 120, 210, 40]
    },
    dairy: {
      key: 'dairy', group: 'daily', icon: 'i-drop', te: 'పాల షాప్', en: 'Dairy / milk',
      blurbEn: 'Milk, curd, paneer', blurbTe: 'పాలు, పెరుగు, పనీర్',
      unit: 'l', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Milk 500 ml', 'Curd 500 g', 'Paneer 200 g', 'Butter 100 g', 'Ghee 500 ml', 'Lassi', 'Buttermilk', 'Khoa 100 g'],
      prices: [30, 35, 90, 60, 320, 25, 15, 45]
    },
    fruit: {
      key: 'fruit', group: 'daily', icon: 'i-apple', te: 'పండ్ల షాప్', en: 'Fruit shop',
      blurbEn: 'Fruit by weight, daily rates', blurbTe: 'బరువు ప్రకారం పండ్లు, రోజు రేట్లు',
      unit: 'kg', fields: ['price', 'unit'], rateBoard: true,
      quick: ['Apple', 'Banana', 'Grapes', 'Orange', 'Mango', 'Pomegranate', 'Papaya', 'Watermelon'],
      prices: [180, 60, 90, 80, 150, 140, 45, 25]
    },
    veg: {
      key: 'veg', group: 'daily', icon: 'i-leaf', te: 'కూరగాయల మార్కెట్', en: 'Vegetable market',
      blurbEn: 'Daily rates, weight billing', blurbTe: 'రోజు రేట్లు, బరువు బిల్లింగ్',
      unit: 'kg', fields: ['price', 'unit'], rateBoard: true,
      quick: ['Tomato', 'Onion', 'Potato', 'Brinjal', 'Beans', 'Carrot', 'Chilli', 'Coriander'],
      prices: [40, 35, 30, 40, 60, 50, 60, 10]
    },
    bakery: {
      key: 'bakery', group: 'daily', icon: 'i-bread', te: 'బేకరీ', en: 'Bakery',
      blurbEn: 'Bread, buns, cakes', blurbTe: 'బ్రెడ్, బన్స్, కేకులు',
      unit: 'pcs', fields: ['price'], rateBoard: false,
      quick: ['Bread loaf', 'Bun', 'Puffs', 'Cake slice', 'Rusk', 'Cookies', 'Cream roll', 'Pizza base'],
      prices: [45, 12, 20, 40, 60, 40, 25, 35]
    },
    sweets: {
      key: 'sweets', group: 'daily', icon: 'i-sweet', te: 'మిఠాయి షాప్', en: 'Sweets',
      blurbEn: 'Sweets by weight', blurbTe: 'బరువు ప్రకారం మిఠాయిలు',
      unit: 'kg', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Laddu', 'Jalebi', 'Mysore pak', 'Kaju katli', 'Barfi', 'Gulab jamun', 'Halwa', 'Dry fruit laddu'],
      prices: [420, 380, 460, 900, 480, 400, 360, 700]
    },
    tea: {
      key: 'tea', group: 'food', icon: 'i-cup', te: 'టీ · కాఫీ · జ్యూస్', en: 'Tea, coffee, juice',
      blurbEn: 'Cups and glasses', blurbTe: 'కప్పులు, గ్లాసులు',
      unit: 'glass', fields: ['price'], rateBoard: false,
      quick: ['Tea', 'Coffee', 'Filter coffee', 'Badam milk', 'Lime juice', 'Orange juice', 'Water bottle', 'Boost'],
      prices: [15, 25, 30, 40, 30, 50, 20, 40]
    },
    pan: {
      key: 'pan', group: 'food', icon: 'i-packet', te: 'పాన్ షాప్', en: 'Pan shop',
      blurbEn: 'Fast counter billing', blurbTe: 'వేగవంతమైన కౌంటర్ బిల్లింగ్',
      unit: 'pcs', fields: ['price'], rateBoard: false,
      quick: ['Cigarette', 'Gutka', 'Pan', 'Cool drink', 'Water', 'Chips', 'Chocolate', 'Match box'],
      prices: [20, 10, 15, 20, 10, 20, 20, 2]
    },
    restaurant: {
      key: 'restaurant', group: 'food', icon: 'i-food', te: 'రెస్టారెంట్ / హోటల్', en: 'Restaurant / hotel',
      blurbEn: 'Dine-in, parcel, kitchen slip', blurbTe: 'డైన్-ఇన్, పార్శిల్, కిచెన్ స్లిప్',
      unit: 'plate', fields: ['price', 'category'], rateBoard: false,
      quick: ['Idli', 'Dosa', 'Vada', 'Puri', 'Meals', 'Veg biryani', 'Chicken biryani',
        'Fried rice', 'Noodles', 'Veg curry', 'Chicken curry', 'Tea', 'Coffee', 'Cool drink'],
      prices: [30, 50, 25, 60, 120, 180, 220, 150, 140, 120, 180, 15, 20, 25]
    },
    medical: {
      key: 'medical', group: 'health', icon: 'i-medicine', te: 'మెడికల్ షాప్', en: 'Medical / pharmacy',
      blurbEn: 'Medicines with batch and expiry', blurbTe: 'బ్యాచ్, ఎక్స్‌పైరీతో మందులు',
      unit: 'strip', fields: ['price', 'batch', 'expiry'], rateBoard: false,
      quick: ['Paracetamol 500', 'Dolo 650', 'Cetirizine', 'ORS sachet', 'Betadine', 'Band-aid', 'Vicks VapoRub', 'Digital thermometer'],
      prices: [25, 30, 20, 22, 45, 15, 95, 180]
    },
    hardware: {
      key: 'hardware', group: 'build', icon: 'i-tools', te: 'హార్డ్‌వేర్ షాప్', en: 'Hardware',
      blurbEn: 'Pipes, fittings, tools', blurbTe: 'పైపులు, ఫిట్టింగులు, టూల్స్',
      unit: 'pcs', fields: ['price', 'unit'], rateBoard: false,
      quick: ['PVC pipe 1 in', 'Tap', 'Switch', 'Wire 1.5 mm', 'Nails 100 g', 'Hinge pair', 'Door lock', 'Paint brush'],
      prices: [120, 150, 60, 22, 40, 45, 320, 70]
    },
    electrical: {
      key: 'electrical', group: 'build', icon: 'i-bulb', te: 'ఎలక్ట్రికల్ షాప్', en: 'Electrical',
      blurbEn: 'Bulbs, wire, boards', blurbTe: 'బల్బులు, వైరు, బోర్డులు',
      unit: 'pcs', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Bulb 9 W', 'Tube light', 'Fan regulator', 'Switch board', 'Wire 1.5 mm', 'MCB', 'Socket', 'Extension board'],
      prices: [90, 220, 180, 120, 24, 320, 60, 350]
    },
    tiles: {
      key: 'tiles', group: 'build', icon: 'i-tiles', te: 'టైల్స్ · శానిటరీ', en: 'Tiles / sanitary',
      blurbEn: 'Billing by square feet', blurbTe: 'చదరపు అడుగుల లెక్క',
      unit: 'sqft', fields: ['price', 'size'], rateBoard: false,
      quick: ['Floor tile 600x600', 'Wall tile', 'Vitrified tile', 'Grout 1 kg', 'Adhesive 20 kg', 'Wash basin', 'Tap', 'Sanitary ware'],
      prices: [65, 45, 85, 120, 380, 1800, 450, 2500]
    },
    stationery: {
      key: 'stationery', group: 'retail', icon: 'i-pen', te: 'స్టేషనరీ షాప్', en: 'Stationery',
      blurbEn: 'Books, pens, paper', blurbTe: 'పుస్తకాలు, పెన్నులు, కాగితం',
      unit: 'pcs', fields: ['price'], rateBoard: false,
      quick: ['Notebook 200 p', 'Pen', 'Pencil', 'Eraser', 'Sharpener', 'Geometry box', 'A4 paper ream', 'Glue stick'],
      prices: [60, 10, 5, 5, 5, 90, 320, 30]
    },
    cloth: {
      key: 'cloth', group: 'retail', icon: 'i-shirt', te: 'బట్టల షాప్', en: 'Cloth / fashion',
      blurbEn: 'Size and colour on the bill', blurbTe: 'బిల్లు మీద సైజు, రంగు',
      unit: 'pcs', fields: ['price', 'size', 'color', 'unit'], rateBoard: false,
      quick: ['Cotton shirt', 'Saree', 'Chudidar material', 'Blouse piece', 'Leggings', 'Towel', 'Bed sheet', 'Dhoti'],
      prices: [650, 1200, 280, 180, 250, 220, 550, 400]
    },
    footwear: {
      key: 'footwear', group: 'retail', icon: 'i-shoe', te: 'చెప్పుల షాప్', en: 'Footwear',
      blurbEn: 'Sizes, pairs, colours', blurbTe: 'సైజులు, జతలు, రంగులు',
      unit: 'pair', fields: ['price', 'size', 'color'], rateBoard: false,
      quick: ['Chappal', 'Sports shoes', 'Sandal', 'School shoes', 'Socks', 'Belt', 'Slippers', 'Shoe polish'],
      prices: [250, 900, 450, 650, 80, 300, 180, 90]
    },
    provision: {
      key: 'provision', group: 'daily', icon: 'i-box', te: 'ప్రొవిజన్, సూపర్ మార్కెట్', en: 'Provision / supermarket',
      blurbEn: 'Bigger grocery, many items', blurbTe: 'పెద్ద కిరాణా, చాలా వస్తువులు',
      unit: 'pcs', fields: ['price', 'mrp', 'unit', 'code'], rateBoard: false,
      quick: ['Rice 25 kg', 'Sugar', 'Sunflower oil', 'Atta 10 kg', 'Toor dal', 'Salt', 'Biscuits', 'Detergent'],
      prices: [1350, 45, 145, 420, 160, 25, 30, 110]
    },
    poultry: {
      key: 'poultry', group: 'daily', icon: 'i-fish', te: 'చికెన్, చేపలు', en: 'Chicken & fish',
      blurbEn: 'Meat and fish by weight', blurbTe: 'బరువు ప్రకారం చికెన్, చేపలు',
      unit: 'kg', fields: ['price', 'unit'], rateBoard: true,
      quick: ['Chicken', 'Chicken curry cut', 'Mutton', 'Fish', 'Prawns', 'Eggs'],
      prices: [240, 260, 700, 320, 450, 7]
    },
    icecream: {
      key: 'icecream', group: 'food', icon: 'i-ice', te: 'ఐస్ క్రీం పార్లర్', en: 'Ice cream parlour',
      blurbEn: 'Scoops, cones, family packs', blurbTe: 'స్కూప్‌లు, కోన్‌లు, ఫ్యామిలీ ప్యాక్',
      unit: 'pcs', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Vanilla scoop', 'Butterscotch scoop', 'Family pack', 'Cone', 'Kulfi', 'Falooda'],
      prices: [40, 45, 260, 35, 40, 80]
    },
    optician: {
      key: 'optician', group: 'health', icon: 'i-glasses', te: 'కళ్లద్దాల షాప్', en: 'Optician',
      blurbEn: 'Lenses, frames, repairs', blurbTe: 'లెన్స్‌లు, ఫ్రేమ్‌లు, మరమ్మతులు',
      unit: 'pcs', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Single vision lens', 'Bifocal lens', 'Frame', 'Sunglasses', 'Lens cleaning', 'Spectacle repair'],
      prices: [700, 1500, 900, 1200, 50, 100]
    },
    salon: {
      key: 'salon', group: 'health', icon: 'i-scissors', te: 'సెలూన్, బ్యూటీ పార్లర్', en: 'Salon / beauty',
      blurbEn: 'Haircut, shave, facial', blurbTe: 'హెయిర్ కట్, షేవ్, ఫేషియల్',
      unit: 'service', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Hair cut', 'Shave', 'Beard trim', 'Facial', 'Hair colour', 'Head massage'],
      prices: [100, 60, 50, 500, 400, 150]
    },
    cosmetics: {
      key: 'cosmetics', group: 'health', icon: 'i-bottle', te: 'కాస్మెటిక్స్, జనరల్ స్టోర్', en: 'Cosmetics & general',
      blurbEn: 'Creams, soaps, expiry on bill', blurbTe: 'క్రీములు, సబ్బులు, ఎక్స్‌పైరీ బిల్లుపై',
      unit: 'pcs', fields: ['price', 'mrp', 'batch', 'expiry', 'unit'], rateBoard: false,
      quick: ['Face cream', 'Shampoo', 'Soap', 'Talcum powder', 'Lipstick', 'Kajal'],
      prices: [120, 180, 45, 90, 250, 60]
    },
    paint: {
      key: 'paint', group: 'build', icon: 'i-brush', te: 'పెయింట్ షాప్', en: 'Paint shop',
      blurbEn: 'Paints, putty, brushes', blurbTe: 'పెయింట్లు, పుట్టీ, బ్రష్‌లు',
      unit: 'l', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Emulsion 4 L', 'Primer 4 L', 'Enamel 1 L', 'Wall putty 40 kg', 'Brush 4 inch', 'Thinner 1 L'],
      prices: [1400, 900, 420, 850, 120, 180]
    },
    fertiliser: {
      key: 'fertiliser', group: 'build', icon: 'i-plant', te: 'ఎరువులు, విత్తనాలు', en: 'Fertiliser & seeds',
      blurbEn: 'Bags, seeds, pesticide', blurbTe: 'బస్తాలు, విత్తనాలు, పురుగుమందు',
      unit: 'bag', fields: ['price', 'batch', 'expiry', 'unit'], rateBoard: false,
      quick: ['Urea 45 kg', 'DAP 50 kg', 'Potash 50 kg', 'Paddy seed 5 kg', 'Pesticide 500 ml', 'Vermicompost 40 kg'],
      prices: [300, 1350, 900, 450, 380, 400]
    },
    gift: {
      key: 'gift', group: 'retail', icon: 'i-gift', te: 'గిఫ్ట్, ఫ్యాన్సీ షాప్', en: 'Gift & fancy',
      blurbEn: 'Gifts, toys, return gifts', blurbTe: 'గిఫ్ట్‌లు, బొమ్మలు, రిటర్న్ గిఫ్ట్‌లు',
      unit: 'pcs', fields: ['price', 'mrp', 'unit'], rateBoard: false,
      quick: ['Gift item', 'Soft toy', 'Photo frame', 'Birthday gift', 'Greeting card', 'Return gift'],
      prices: [250, 300, 200, 450, 60, 40]
    },
    jewellery: {
      key: 'jewellery', group: 'retail', icon: 'i-gem', te: 'బంగారు దుకాణం', en: 'Jewellery',
      blurbEn: 'Gold and silver by gram', blurbTe: 'బంగారం, వెండి గ్రాముల లెక్కన',
      unit: 'g', fields: ['price', 'unit'], rateBoard: true,
      quick: ['Gold 22K chain', 'Gold 22K ring', 'Gold bangles', 'Silver anklet', 'Silver coin 10 g', 'Making charge'],
      prices: [7200, 6500, 7000, 900, 950, 800]
    },
    mobile: {
      key: 'mobile', group: 'trade', icon: 'i-phone', te: 'మొబైల్, రీచార్జ్', en: 'Mobile & recharge',
      blurbEn: 'Recharge, phones, accessories', blurbTe: 'రీచార్జ్, ఫోన్లు, యాక్సెసరీలు',
      unit: 'pcs', fields: ['price', 'serial', 'unit'], rateBoard: false,
      quick: ['Recharge ₹199', 'Recharge ₹299', 'Back cover', 'Charger', 'Earphones', 'Tempered glass'],
      prices: [199, 299, 150, 450, 350, 120]
    },
    electronics: {
      key: 'electronics', group: 'trade', icon: 'i-plug', te: 'ఎలక్ట్రానిక్స్, ఇల్లు పరికరాలు', en: 'Electronics & appliances',
      blurbEn: 'Serial number on the bill', blurbTe: 'బిల్లు మీద సీరియల్ నంబర్',
      unit: 'pcs', fields: ['price', 'serial', 'unit'], rateBoard: false,
      quick: ['LED bulb', 'Extension board', 'Ceiling fan', 'Mixer grinder', 'Iron box', 'Switch'],
      prices: [120, 350, 1800, 2500, 700, 60]
    },
    autospares: {
      key: 'autospares', group: 'trade', icon: 'i-tools', te: 'ఆటో స్పేర్ పార్ట్స్', en: 'Auto spares',
      blurbEn: 'Part numbers, oils, spares', blurbTe: 'పార్ట్ నంబర్లు, ఆయిల్స్, స్పేర్లు',
      unit: 'pcs', fields: ['price', 'unit', 'code'], rateBoard: false,
      quick: ['Engine oil 1 L', 'Brake pad', 'Clutch cable', 'Spark plug', 'Mirror', 'Horn'],
      prices: [480, 650, 180, 150, 250, 300]
    },
    furniture: {
      key: 'furniture', group: 'trade', icon: 'i-sofa', te: 'ఫర్నిచర్ షాప్', en: 'Furniture',
      blurbEn: 'Chairs, cots, almirahs', blurbTe: 'కుర్చీలు, మంచాలు, బీరువాలు',
      unit: 'pcs', fields: ['price', 'unit'], rateBoard: false,
      quick: ['Plastic chair', 'Study table', 'Cot 6 ft', 'Mattress 6 inch', 'Steel almirah', 'Sofa 3 seater'],
      prices: [550, 3200, 9000, 4500, 14000, 18000]
    }
  };

  var TYPE_ORDER = ['kirana', 'provision', 'dairy', 'fruit', 'veg', 'poultry', 'bakery', 'sweets',
    'restaurant', 'tea', 'icecream', 'pan',
    'medical', 'optician', 'salon', 'cosmetics',
    'hardware', 'electrical', 'paint', 'tiles', 'fertiliser',
    'cloth', 'footwear', 'stationery', 'gift', 'jewellery',
    'mobile', 'electronics', 'autospares', 'furniture'];
  function typesInGroup(group) {
    return Object.keys(TYPES).filter(function (k) { return TYPES[k].group === group; })
      .sort(function (a, b) { return TYPE_ORDER.indexOf(a) - TYPE_ORDER.indexOf(b); });
  }

  var TYPE_GST = {
    kirana: 5, provision: 5, dairy: 0, fruit: 0, veg: 0, poultry: 0, bakery: 5, sweets: 5,
    restaurant: 5, tea: 5, icecream: 18, pan: 28,
    medical: 12, optician: 12, salon: 18, cosmetics: 18,
    hardware: 18, electrical: 18, paint: 18, tiles: 18, fertiliser: 5,
    cloth: 5, footwear: 5, stationery: 12, gift: 18, jewellery: 5,
    mobile: 18, electronics: 18, autospares: 28, furniture: 18
  };
  function typeGst(key) { return TYPE_GST[key] != null ? TYPE_GST[key] : 0; }
  var GST_RATES = [0, 5, 12, 18, 28];

  function typeMetaFor(key) { return TYPES[key] || TYPES.kirana; }
  var DECIMAL_UNITS = { kg: 1, g: 1, l: 1, ml: 1, metre: 1, m: 1, ft: 1, sqft: 1 };

  /* ------------------------------------------------------------ i18n ---- */
  var STR = {
    en: {
      home: 'Home', newBill: 'Bill', items: 'Items', itemsShort: 'Items', credit: 'Credit', dayEnd: 'Day End', dayEndShort: 'Day End',
      settings: 'Settings', todaySales: 'Today sales', bills: 'Bills', cash: 'Cash', upi: 'UPI',
      onCredit: 'On credit', total: 'Total', add: 'Add', save: 'Save', cancel: 'Cancel',
      delete: 'Delete', edit: 'Edit', search: 'Search item', scan: 'Scan', qty: 'Qty',
      price: 'Price', amount: 'Amount', shopName: 'Shop name', ownerName: 'Owner name',
      phone: 'Phone', address: 'Address', upiId: 'UPI ID', next: 'Next', back: 'Back',
      finish: 'Finish', print: 'Print', share: 'Share', customer: 'Customer',
      customers: 'Customers', owes: 'Owes', paid: 'Paid', payment: 'Payment',
      table: 'Table', parcel: 'Parcel', kitchen: 'Kitchen slip', rates: 'Rate board',
      weight: 'Weight', kg: 'kg', gram: 'g', topItems: 'Top items', noData: 'Nothing here yet',
      backup: 'Backup to file', restore: 'Restore from file', install: 'Download app',
      language: 'Language', theme: 'Theme', businessType: 'Business type', newItem: 'New item',
      billSaved: 'Bill saved', addedToCart: 'Added', cartEmpty: 'Cart is empty', cartHint: 'Tap an item to add',
      chooseType: 'What kind of shop is this?', yourShop: 'Your shop', shopSetup: 'Shop details',
      start: 'Start billing', skipSetup: 'Skip setup, start billing', quickAdd: 'Quick add', favourites: 'Favourites', allItems: 'All items',
      change: 'Change', done: 'Done', name: 'Name', rate: 'Rate', unit: 'Unit',
      mrp: 'MRP', code: 'Barcode / code', category: 'Category', veg: 'Vegetables',
      todaysRates: 'Today\'s rates', setRates: 'Set today\'s rates', saveRates: 'Save rates',
      rateSaved: 'Rates saved', bill: 'Bill', billNo: 'Bill no', date: 'Date',
      thanks: 'Thank you, visit again', payNow: 'Pay', markPaid: 'Mark paid',
      split: 'Split', cashPart: 'Cash part', upiPart: 'UPI part', creditBill: 'Credit bill',
      newCustomer: 'New customer', selectCustomer: 'Select customer', reminder: 'WhatsApp reminder',
      balance: 'Balance', received: 'Received', addCredit: 'Add credit', settle: 'Settle',
      noBills: 'No bills yet', noCustomers: 'No customers yet', noItems: 'No items yet',
      addItemsFirst: 'Add a few items first', dayendFor: 'Day', avgBill: 'Avg bill',
      transactions: 'Transactions', exportDone: 'Backup file saved', imported: 'Data restored',
      importedBad: 'That file is not a valid backup', confirmDelete: 'Delete this?',
      offlineReady: 'Works offline', installHint: 'Add to home screen for one-tap open',
      scanHint: 'Point the camera at the barcode', notSupported: 'Scanning is not supported here',
      upiMissing: 'Add your UPI ID in Settings to show a QR', setUpi: 'Set UPI ID',
      customerName: 'Customer name', customerPhone: 'Customer phone', amountRupees: 'Amount',
      topBy: 'by sales', orderSlip: 'Order slip', sendKitchen: 'Send to kitchen',
      charge: 'Charge', payTitle: 'Take payment', paidBy: 'Paid by', change: 'Change',
      billTotal: 'Bill total', itemsCount: 'items', openBills: 'Open', newBillShort: 'New bill',
      clearCart: 'Clear', reset: 'Reset app data', about: 'About', version: 'Version',
      themeLight: 'Light', themeDark: 'Dark', langEn: 'English', langTe: 'తెలుగు',
      stockHint: 'Keep it short. You can edit anytime.', storeBlocked: 'This browser is blocking storage, so bills will not be saved. Open this link in Chrome.', saved: 'Saved', required: 'Required',
      billHistory: 'Recent bills', viewAll: 'View all', rateFor: 'Rate', perKg: 'per kg',
      grossTotal: 'Subtotal', discount: 'Discount', roundOff: 'Round off', payMode: 'Payment mode',
      tableNo: 'Table', parcels: 'Parcel orders', dashboard: 'Dashboard', welcome: 'Welcome',
      yourData: 'Your data stays on this phone', backupHint: 'Save a JSON file you can restore anywhere', lastBackup: 'Last backup',
      restoreHint: 'Choose a backup file', upiHint: 'Example: shopname@okicici or 9876543210@ybl',
      scanUnsupported: 'Camera scan needs Chrome on Android. Type the code instead.',
      batch: 'Batch', expiry: 'Expiry', size: 'Size', colour: 'Colour', qtyEdit: 'Qty',
      serial: 'Serial / IMEI', stock: 'Stock', stockOptional: 'Stock (optional)', itemsLeft: 'left',
      lowStock: 'Low stock', lowStockTitle: 'Running low', outOfStock: 'Out of stock',
      expenses: 'Expenses', addExpense: 'Add expense', expenseNote: 'What was it for? (e.g. vegetables)',
      cashInHand: 'Cash in hand', noExpenses: 'No expenses yet', printSize: 'Print size',
      discApply: 'Apply discount', discClear: 'Remove discount', expensesToday: 'Today\'s expenses',
      whatYouSell: 'What do you sell?', pickHint: 'Tick the items you sell. Change any rate now or later.',
      addOwn: 'Add your own item', ownItemName: 'Item name', ticked: 'ticked',
      noneTicked: 'Nothing ticked. You can tick items, or add them later from Items.',
      gstin: 'GSTIN', gstType: 'GST type', gstOff: 'No GST', gstRegular: 'GST bill', gstComposition: 'Composition',
      gstBill: 'GST bill', gstRate: 'GST rate', hsn: 'HSN code', taxable: 'Taxable value', cgst: 'CGST', sgst: 'SGST',
      taxInvoice: 'TAX INVOICE', billOfSupply: 'BILL OF SUPPLY',
      compositionLine: 'Composition taxable person, not eligible to collect tax on supplies',
      gstSummary: 'GST summary', ratesInclusive: 'Rates include GST', gstMissing: 'Enter your GSTIN in Settings to print a GST bill',
      counter: 'Counter', counterName: 'Counter name', counterPrefix: 'Bill number prefix',
      exportDay: 'Send this day to another counter', importDay: 'Import another counter file',
      combinedDay: 'Both counters together', otherCounters: 'Other counters', counterSaved: 'Counter saved',
      gstinBad: 'GSTIN must be 15 characters, like 36ABCDE1234F1Z5', state: 'State', dayFileBad: 'That file is not a counter file', importedDay: 'Counter file imported',
      ofTotal: 'of', thisCounter: 'This counter', noGst: 'No GST bills today',
      shopType: 'Shop type', runSetup: 'Run setup again', seeDemo: 'See a demo shop',
      startOwn: 'Start your own shop', demoNote: 'Demo shop. This is not your shop data.',
      cashAfter: 'Cash after expenses', stockHintItem: 'Optional. Bills reduce it; you can add stock here.',
      howToBill: 'How to make a bill', threeSteps: 'Three steps',
      firstBill: 'Make your first bill',
      firstBillSub: 'No bills yet. Your first bill takes under a minute.',
      gs1: 'Tap the items the customer is buying',
      gs1s: 'They land in the bill at the bottom of the screen.',
      gs2: 'For kilo items set the weight, then tap Charge',
      gs2s: 'Use the weight keypad, or + and − for pieces.',
      gs3: 'Take cash or show the UPI QR, then share or print',
      gs3s: 'The bill goes to WhatsApp, or prints on a thermal printer.',
      guideTip: 'Open this again any time from the ? button at the top.',
      gotIt: 'Got it', pickItems: 'Pick the items I sell',
      moreDetails: 'Address, GST and other details',
      quickHint: 'The shop name is enough to start. Everything can be changed later in Settings.',
      todayLabel: 'Today', startBilling: 'Start billing', nameNeeded: 'Enter your shop name'
    },
    te: {
      home: 'హోమ్', newBill: 'బిల్లు', items: 'వస్తువులు', itemsShort: 'సరుకు', credit: 'అప్పులు', dayEnd: 'రోజు ముగింపు', dayEndShort: 'రోజు',
      settings: 'సెట్టింగ్స్', todaySales: 'ఈరోజు అమ్మకం', bills: 'బిల్లులు', cash: 'నగదు', upi: 'యూపీఐ',
      onCredit: 'అప్పు', total: 'మొత్తం', add: 'జోడించు', save: 'సేవ్ చేయి', cancel: 'రద్దు',
      delete: 'తొలగించు', edit: 'మార్చు', search: 'వస్తువు వెతుకు', scan: 'స్కాన్', qty: 'సంఖ్య',
      price: 'ధర', amount: 'మొత్తం', shopName: 'దుకాణం పేరు', ownerName: 'యజమాని పేరు',
      phone: 'ఫోన్ నంబర్', address: 'చిరునామా', upiId: 'యూపీఐ ఐడీ', next: 'తరువాత', back: 'వెనుకకు',
      finish: 'పూర్తి చేయి', print: 'ప్రింట్', share: 'పంపు', customer: 'కస్టమర్',
      customers: 'కస్టమర్లు', owes: 'బాకీ', paid: 'చెల్లించారు', payment: 'చెల్లింపు',
      table: 'టేబుల్', parcel: 'పార్శిల్', kitchen: 'కిచెన్ స్లిప్', rates: 'రేట్ల బోర్డు',
      weight: 'బరువు', kg: 'కిలో', gram: 'గ్రా', topItems: 'ఎక్కువ అమ్ముడైనవి', noData: 'ఇంకా ఏమీ లేదు',
      backup: 'ఫైల్‌గా బ్యాకప్', restore: 'ఫైల్ నుండి రీస్టోర్', install: 'యాప్ డౌన్‌లోడ్',
      language: 'భాష', theme: 'థీమ్', businessType: 'వ్యాపార రకం', newItem: 'కొత్త వస్తువు',
      billSaved: 'బిల్లు సేవ్ అయింది', addedToCart: 'జోడించారు', cartEmpty: 'బిల్లులో ఏమీ లేదు', cartHint: 'వస్తువు మీద నొక్కి జోడించండి',
      chooseType: 'మీ దుకాణం ఏ రకం?', yourShop: 'మీ దుకాణం', shopSetup: 'దుకాణం వివరాలు',
      start: 'బిల్లింగ్ మొదలుపెట్టు', skipSetup: 'సెటప్ వదిలేసి బిల్లింగ్ మొదలుపెట్టు', quickAdd: 'త్వరగా జోడించు', favourites: 'ముఖ్యమైనవి', allItems: 'అన్ని వస్తువులు',
      change: 'మార్చు', done: 'పూర్తయింది', name: 'పేరు', rate: 'రేటు', unit: 'యూనిట్',
      mrp: 'ఎంఆర్‌పీ', code: 'బార్‌కోడ్ / కోడ్', category: 'వర్గం', veg: 'కూరగాయలు',
      todaysRates: 'ఈరోజు రేట్లు', setRates: 'ఈరోజు రేట్లు పెట్టు', saveRates: 'రేట్లు సేవ్ చేయి',
      rateSaved: 'రేట్లు సేవ్ అయ్యాయి', bill: 'బిల్లు', billNo: 'బిల్లు నంబర్', date: 'తేదీ',
      thanks: 'ధన్యవాదాలు, మళ్ళీ రండి', payNow: 'చెల్లించు', markPaid: 'చెల్లింది',
      split: 'విభజన', cashPart: 'నగదు భాగం', upiPart: 'యూపీఐ భాగం', creditBill: 'అప్పు బిల్లు',
      newCustomer: 'కొత్త కస్టమర్', selectCustomer: 'కస్టమర్ ఎంచుకో', reminder: 'వాట్సాప్ రిమైండర్',
      balance: 'బాకీ', received: 'అందింది', addCredit: 'అప్పు జోడించు', settle: 'సెటిల్',
      noBills: 'ఇంకా బిల్లులు లేవు', noCustomers: 'ఇంకా కస్టమర్లు లేరు', noItems: 'ఇంకా వస్తువులు లేవు',
      addItemsFirst: 'మొదట కొన్ని వస్తువులు జోడించండి', dayendFor: 'రోజు', avgBill: 'సగటు బిల్లు',
      transactions: 'లావాదేవీలు', exportDone: 'బ్యాకప్ ఫైల్ సేవ్ అయింది', imported: 'డేటా రీస్టోర్ అయింది',
      importedBad: 'ఈ ఫైల్ సరైన బ్యాకప్ కాదు', confirmDelete: 'దీన్ని తొలగించాలా?',
      offlineReady: 'ఇంటర్నెట్ లేకుండా పనిచేస్తుంది', installHint: 'ఒక్క ట్యాప్‌లో ఓపెన్ కావాలంటే హోమ్ స్క్రీన్‌కు జోడించండి',
      scanHint: 'బార్‌కోడ్‌పై కెమెరా చూపండి', notSupported: 'ఇక్కడ స్కానింగ్ పనిచేయదు',
      upiMissing: 'క్యూఆర్ కోసం సెట్టింగ్స్‌లో యూపీఐ ఐడీ పెట్టండి', setUpi: 'యూపీఐ ఐడీ పెట్టు',
      customerName: 'కస్టమర్ పేరు', customerPhone: 'కస్టమర్ ఫోన్', amountRupees: 'మొత్తం',
      topBy: 'అమ్మకం ప్రకారం', orderSlip: 'ఆర్డర్ స్లిప్', sendKitchen: 'కిచెన్‌కు పంపు',
      charge: 'బిల్లు వేయి', payTitle: 'చెల్లింపు తీసుకో', paidBy: 'చెల్లించినది', change: 'మార్పు',
      billTotal: 'బిల్లు మొత్తం', itemsCount: 'వస్తువులు', openBills: 'ఓపెన్', newBillShort: 'కొత్త బిల్లు',
      clearCart: 'ఖాళీ చేయి', reset: 'యాప్ డేటా రీసెట్', about: 'గురించి', version: 'వెర్షన్',
      themeLight: 'లైట్', themeDark: 'డార్క్', langEn: 'English', langTe: 'తెలుగు',
      stockHint: 'చిన్నగా ఉంచండి. ఎప్పుడైనా మార్చుకోవచ్చు.', storeBlocked: 'ఈ బ్రౌజర్ స్టోరేజ్ ను బ్లాక్ చేసింది, బిల్లులు సేవ్ అవ్వవు. ఈ లింక్ Chrome లో తెరవండి.', saved: 'సేవ్ అయింది', required: 'తప్పనిసరి',
      billHistory: 'ఇటీవలి బిల్లులు', viewAll: 'అన్నీ చూడు', rateFor: 'రేటు', perKg: 'కిలోకు',
      grossTotal: 'సబ్ టోటల్', discount: 'తగ్గింపు', roundOff: 'రౌండ్ ఆఫ్', payMode: 'చెల్లింపు విధానం',
      tableNo: 'టేబుల్', parcels: 'పార్శిల్ ఆర్డర్లు', dashboard: 'డాష్‌బోర్డ్', welcome: 'స్వాగతం',
      yourData: 'మీ డేటా ఈ ఫోన్‌లోనే ఉంటుంది', backupHint: 'ఎక్కడైనా రీస్టోర్ చేయగల JSON ఫైల్ సేవ్ చేయండి', lastBackup: 'చివరి బ్యాకప్',
      restoreHint: 'బ్యాకప్ ఫైల్ ఎంచుకోండి', upiHint: 'ఉదా: shopname@okicici లేదా 9876543210@ybl',
      scanUnsupported: 'కెమెరా స్కాన్ Android Chrome లో పనిచేస్తుంది. కోడ్ టైప్ చేయండి.',
      batch: 'బ్యాచ్', expiry: 'ఎక్స్‌పైరీ', size: 'సైజు', colour: 'రంగు', qtyEdit: 'పరిమాణం',
      serial: 'సీరియల్ / ఐఎంఈఐ', stock: 'నిల్వ', stockOptional: 'నిల్వ (ఐచ్ఛికం)', itemsLeft: 'మిగిలాయి',
      lowStock: 'నిల్వ తక్కువ', lowStockTitle: 'నిల్వ తక్కువ ఉన్నవి', outOfStock: 'నిల్వ లేదు',
      expenses: 'ఖర్చులు', addExpense: 'ఖర్చు జోడించు', expenseNote: 'ఖర్చు ఏమిటి? (ఉదా: కూరగాయలు)',
      cashInHand: 'చేతిలో నగదు', noExpenses: 'ఇంకా ఖర్చులు లేవు', printSize: 'ప్రింట్ సైజు',
      discApply: 'తగ్గింపు పెట్టు', discClear: 'తగ్గింపు తీసేయి', expensesToday: 'ఈరోజు ఖర్చులు',
      whatYouSell: 'మీరు ఏమి అమ్ముతారు?', pickHint: 'మీరు అమ్మే వస్తువులను టిక్ చేయండి. ధరలు ఇప్పుడే లేదా తరువాత మార్చుకోవచ్చు.',
      addOwn: 'మీ వస్తువు జోడించు', ownItemName: 'వస్తువు పేరు', ticked: 'టిక్ అయ్యాయి',
      noneTicked: 'ఏదీ టిక్ చేయలేదు. టిక్ చేయండి, లేదా తరువాత వస్తువుల్లో జోడించండి.',
      gstin: 'జీఎస్‌టీ నంబర్ (GSTIN)', gstType: 'జీఎస్‌టీ రకం', gstOff: 'జీఎస్‌టీ లేదు', gstRegular: 'జీఎస్‌టీ బిల్లు', gstComposition: 'కంపోజిషన్',
      gstBill: 'జీఎస్‌టీ బిల్లు', gstRate: 'జీఎస్‌టీ శాతం', hsn: 'హెచ్‌ఎస్‌ఎన్ కోడ్', taxable: 'పన్ను విలువ', cgst: 'సీజీఎస్‌టీ', sgst: 'ఎస్‌జీఎస్‌టీ',
      taxInvoice: 'ట్యాక్స్ ఇన్‌వాయిస్', billOfSupply: 'బిల్ ఆఫ్ సప్లై',
      compositionLine: 'కంపోజిషన్ పన్ను చెల్లించే వ్యక్తి, ఈ సరుకుపై పన్ను వసూలు చేయరాదు',
      gstSummary: 'జీఎస్‌టీ సారాంశం', ratesInclusive: 'ధరల్లో జీఎస్‌టీ కలిపి ఉంది', gstMissing: 'జీఎస్‌టీ బిల్లు కోసం సెట్టింగ్స్‌లో జీఎస్‌టీ నంబర్ పెట్టండి',
      counter: 'కౌంటర్', counterName: 'కౌంటర్ పేరు', counterPrefix: 'బిల్లు నంబర్ ముందు అక్షరాలు',
      exportDay: 'ఈ రోజు ఇతర కౌంటర్‌కు పంపు', importDay: 'ఇతర కౌంటర్ ఫైల్ తీసుకో',
      combinedDay: 'రెండు కౌంటర్లు కలిపి', otherCounters: 'ఇతర కౌంటర్లు', counterSaved: 'కౌంటర్ సేవ్ అయింది',
      gstinBad: 'జీఎస్‌టీ నంబర్ 15 అక్షరాలు ఉండాలి, ఉదా: 36ABCDE1234F1Z5', state: 'రాష్ట్రం', dayFileBad: 'ఇది కౌంటర్ ఫైల్ కాదు', importedDay: 'కౌంటర్ ఫైల్ తీసుకున్నాం',
      ofTotal: 'లో', thisCounter: 'ఈ కౌంటర్', noGst: 'ఈరోజు జీఎస్‌టీ బిల్లులు లేవు',
      shopType: 'దుకాణం రకం', runSetup: 'సెటప్ మళ్ళీ చేయి', seeDemo: 'డెమో దుకాణం చూడండి',
      startOwn: 'మీ దుకాణం మొదలుపెట్టు', demoNote: 'ఇది డెమో దుకాణం. ఇది మీ దుకాణం డేటా కాదు.',
      cashAfter: 'ఖర్చుల తర్వాత నగదు', stockHintItem: 'ఐచ్ఛికం. బిల్లు వేస్తే తగ్గుతుంది. ఇక్కడ నిల్వ జోడించవచ్చు.',
      howToBill: 'బిల్లు ఎలా వేయాలి', threeSteps: 'మూడు స్టెప్పులు',
      firstBill: 'మొదటి బిల్లు వేయండి',
      firstBillSub: 'ఇంకా బిల్లులు లేవు. మొదటి బిల్లు ఒక నిమిషంలో పూర్తవుతుంది.',
      gs1: 'కస్టమర్ కొనే వస్తువులను నొక్కండి',
      gs1s: 'అవి కింద బిల్లులో చేరుతాయి.',
      gs2: 'కిలో వస్తువులకు బరువు పెట్టి, బిల్లు వేయి నొక్కండి',
      gs2s: 'బరువు కీప్యాడ్ వాడండి. పీసులకు + మరియు − బటన్లు.',
      gs3: 'నగదు తీసుకోండి లేదా యూపీఐ క్యూర్ చూపండి, తర్వాత పంపండి లేదా ప్రింట్ చేయండి',
      gs3s: 'బిల్లు వాట్సాప్‌లో పంపవచ్చు, థర్మల్ ప్రింటర్‌లో ప్రింట్ చేయవచ్చు.',
      guideTip: 'పైన ? బటన్ నొక్కితే ఈ గైడ్ మళ్ళీ తెరుచుకుంటుంది.',
      gotIt: 'అర్థమైంది', pickItems: 'నేను అమ్మే వస్తువులు ఎంచుకో',
      moreDetails: 'చిరునామా, జీఎస్టీ, ఇతర వివరాలు',
      quickHint: 'దుకాణం పేరు చాలు. తర్వాత సెట్టింగ్స్‌లో అన్నీ మార్చుకోవచ్చు.',
      todayLabel: 'ఈరోజు', startBilling: 'బిల్లింగ్ మొదలుపెట్టు', nameNeeded: 'దుకాణం పేరు పెట్టండి'
    }
  };

  /* ------------------------------------------------------------ helpers */
  function lang() { return (S && S.settings.lang) === 'te' ? 'te' : 'en'; }
  function t(key) {
    var L = STR[lang()] || STR.en;
    return (L[key] != null ? L[key] : (STR.en[key] != null ? STR.en[key] : key));
  }
  function n(v) { var x = Number(v); return isFinite(x) ? x : 0; }
  function round2(v) { return Math.round(n(v) * 100) / 100; }
  function money(v) {
    var x = round2(v);
    var opts = (Math.abs(x % 1) > 0.004)
      ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      : { maximumFractionDigits: 0 };
    try { return '₹' + x.toLocaleString('en-IN', opts); }
    catch (e) { return '₹' + x; }
  }
  function num(v) { try { return n(v).toLocaleString('en-IN'); } catch (e) { return String(v); } }
  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dayKey(ts) {
    var d = ts ? new Date(ts) : new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  var MONTHS = {
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    te: ['జనవరి', 'ఫిబ్రవరి', 'మార్చి', 'ఏప్రిల్', 'మే', 'జూన్', 'జూలై', 'ఆగస్టు', 'సెప్టెంబర్', 'అక్టోబర్', 'నవంబర్', 'డిసెంబర్']
  };
  var WEEKDAYS = {
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    te: ['ఆది', 'సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని']
  };
  function itemsLabel(c) {
    var k = n(c);
    if (lang() === 'te') return k + ' ' + (k === 1 ? 'వస్తువు' : 'వస్తువులు');
    return k + ' ' + (k === 1 ? 'item' : 'items');
  }
  function dayLabel(key) {
    var p = String(key).split('-');
    var y = Number(p[0]), mo = Number(p[1]), da = Number(p[2]);
    if (!y || !mo || !da) return String(key);
    var d = new Date(y, mo - 1, da);
    var L = lang();
    var month = (MONTHS[L] || MONTHS.en)[d.getMonth()];
    var wd = (WEEKDAYS[L] || WEEKDAYS.en)[d.getDay()];
    return L === 'te' ? (da + ' ' + month + ', ' + wd) : (wd + ', ' + da + ' ' + month);
  }
  function timeLabel(ts) {
    try {
      return new Date(ts).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
    } catch (e) { return ''; }
  }
  function el(html) {
    var tpl = document.createElement('template');
    tpl.innerHTML = String(html).trim();
    return tpl.content.firstElementChild;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function toast(msg) {
    var box = $('#toast');
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('show'); });
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      box.classList.remove('show');
      setTimeout(function () { box.hidden = true; }, 220);
    }, 2100);
  }

  /* -------------------------------------------------------------- state */
  var S = null;

  function blankState() {
    return {
      v: APP_VERSION,
      settings: {
        lang: 'en', theme: 'dark', btype: 'kirana',
        shop: { name: '', owner: '', phone: '', address: '', upi: '', gstin: '' },
        billPrefix: 'INV', onboarded: false, lowStock: 5, printSize: '58', guideSeen: false,
        gstMode: 'off', counterName: 'Counter 1', counterPrefix: 'C1', counterId: uid('ct')
      },
      items: [], bills: [], customers: [], ledger: [], rates: {}, expenses: [], counterDays: {},
      counters: { bill: 0, order: 0 },
      meta: { created: Date.now(), updated: Date.now() }
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(storeKey());
      if (!raw) return blankState();
      var d = JSON.parse(raw);
      var base = blankState();
      if (!d || typeof d !== 'object') return base;
      d.settings = Object.assign(base.settings, d.settings || {});
      d.settings.shop = Object.assign(base.settings.shop, (d.settings && d.settings.shop) || {});
      d.items = Array.isArray(d.items) ? d.items : [];
      d.bills = Array.isArray(d.bills) ? d.bills : [];
      d.customers = Array.isArray(d.customers) ? d.customers : [];
      d.ledger = Array.isArray(d.ledger) ? d.ledger : [];
      d.expenses = Array.isArray(d.expenses) ? d.expenses : [];
      d.counterDays = d.counterDays && typeof d.counterDays === 'object' ? d.counterDays : {};
      if (!d.settings.counterId) d.settings.counterId = uid('ct');
      if (!d.settings.counterName) d.settings.counterName = 'Counter 1';
      if (!d.settings.counterPrefix) d.settings.counterPrefix = 'C1';
      if (!d.settings.gstMode) d.settings.gstMode = 'off';
      d.rates = d.rates && typeof d.rates === 'object' ? d.rates : {};
      d.counters = Object.assign(base.counters, d.counters || {});
      d.meta = Object.assign(base.meta, d.meta || {});
      // v1.1: the premium look is dark by default. Anyone who never chose a
      // theme themselves moves to it once; a chosen theme is left alone.
      if (!d.meta.themeChosen) d.settings.theme = 'dark';
      return d;
    } catch (e) {
      console.error('load failed', e);
      return blankState();
    }
  }

  var saveTimer = null;
  function save(now) {
    S.meta.updated = Date.now();
    var write = function () {
      try {
        localStorage.setItem(storeKey(), JSON.stringify(S));
        if (storageBroken) { storageBroken = false; var sb = $('#storebar'); if (sb) sb.hidden = true; }
      } catch (e) {
        console.error('save failed', e);
        storageBroken = true;
        var bar = $('#storebar');
        if (bar) { bar.hidden = false; }
      }
    };
    if (now) { clearTimeout(saveTimer); write(); return; }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(write, 120);
  }

  /* ======================================================================
     App shell: theme, language, router, delegated actions
     ====================================================================== */

  var SCREENS = {};
  var ACT = {};
  var current = { name: '', param: '' };
  var installEvent = null;
  var storageBroken = false;
  var cart = [];          // working bill lines
  var billCtx = { table: '', kind: 'dine', note: '' };
  var ratesDraft = {};    // veg rate board editing buffer

  function fatal(msg, hint) {
    var bar = $('#errbar'), txt = $('#errbarText');
    if (!bar || !txt) return;
    txt.textContent = String(msg || 'Something went wrong') + (hint ? ' — ' + hint : '');
    bar.hidden = false;
  }
  function clearFatal() { var bar = $('#errbar'); if (bar) bar.hidden = true; }
  window.addEventListener('error', function (e) {
    fatal('App error: ' + ((e && e.message) || 'unknown'), 'tap Reload');
  });
  window.addEventListener('unhandledrejection', function (e) {
    var r = e && e.reason;
    fatal('App error: ' + ((r && r.message) || r || 'unknown'), 'tap Reload');
  });

  // the tab bar's real height changes with font size and safe area, so measure it
  function syncHeights() {
    try {
      var tb = document.getElementById('tabbar');
      var h = tb && !tb.hidden ? Math.round(tb.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--tabbar-h', (h || 0) + 'px');
    } catch (e) {}
  }
  window.addEventListener('resize', syncHeights);
  window.addEventListener('orientationchange', syncHeights);

  function applyChrome() {
    try { document.documentElement.setAttribute('data-print', S.settings.printSize || '58'); } catch (e) {}
    var dark = S.settings.theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.body.setAttribute('lang', lang());
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0A0E11' : '#0B4F45');

    var dbar = $('#demobar');
    if (dbar) dbar.hidden = !demoMode;
    var shop = S.settings.shop || {};
    var brand = $('#brandName'), sub = $('#brandSub');
    if (brand) brand.textContent = shop.name || 'SV Prime Billing';
    if (sub) {
      var typeLabel = S.settings.btype && TYPES[S.settings.btype] ? TYPES[S.settings.btype][lang()] : '';
      var ctr = S.settings.counterName ? (S.settings.counterName + (S.settings.counterPrefix ? ' · ' + S.settings.counterPrefix : '')) : '';
      sub.textContent = [typeLabel, ctr].filter(Boolean).join(' · ') || 'Data on this phone';
    }
    var langTag = $('#langBtn .lang-tag');
    if (langTag) langTag.textContent = lang() === 'te' ? 'EN' : 'తె';
    var themeUse = $('#themeBtn use');
    if (themeUse) themeUse.setAttribute('href', dark ? '#i-sun' : '#i-moon');
    var back = $('#backBtn');
    if (back) back.setAttribute('aria-label', t('back'));

    document.querySelectorAll('[data-t]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-t'));
    });
  }

  /* ------------------------------------------------------------- router */
  function parseHash() {
    var raw = String(location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean);
    var name = parts[0] || '';
    var param = parts[1] || '';
    if (!name) name = S.settings.onboarded ? 'home' : 'setup';
    if (!S.settings.onboarded && name !== 'setup') name = 'setup';
    return { name: name, param: param };
  }

  var TAB_ROUTES = { home: 1, bill: 1, items: 1, credit: 1, dayend: 1 };

  function go(path, replace) {
    var hash = '#/' + String(path).replace(/^#?\/?/, '');
    if (replace) {
      try { history.replaceState(null, '', hash); } catch (e) { location.hash = hash; }
      render();
    } else if (location.hash === hash) {
      render();
    } else {
      location.hash = hash;
    }
  }

  function render() {
    var r = parseHash();
    var screen = SCREENS[r.name] || SCREENS.home;
    if (!screen) { fatal('No screen for ' + r.name); return; }
    current = r;
    var showTabs = !!TAB_ROUTES[r.name];
    var tabbar = $('#tabbar');
    if (tabbar) tabbar.hidden = !showTabs;
    syncHeights();
    var view = $('#view');
    view.classList.toggle('no-tabs', !showTabs);
    var back = $('#backBtn');
    if (back) back.hidden = !(r.name === 'receipt' || r.name === 'settings' || r.name === 'customer' || r.name === 'rates');
    closeSheet(true);
    var html;
    try {
      html = screen.render(r.param);
    } catch (e) {
      console.error('render ' + r.name, e);
      fatal('Screen failed to draw: ' + (e && e.message), 'tap Reload');
      html = '<div class="empty"><b>Something went wrong</b>' +
        '<div style="margin-top:12px"><button class="btn btn-primary btn-sm" data-act="reloadApp">Reload</button></div></div>';
    }
    clearFatal();
    view.innerHTML = html;
    document.querySelectorAll('.tab').forEach(function (a) {
      if (a.getAttribute('data-route') === r.name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (screen.after) { try { screen.after(r.param); } catch (e) { console.error(e); } }
    applyChrome();
    syncHeights();
    setTimeout(syncHeights, 60);
    try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('popstate', render);

  /* ------------------------------------------------------------ sheets */
  function openSheet(html, opts) {
    var overlay = $('#overlay'), sheet = $('#sheet');
    if (!overlay || !sheet) return;
    sheet.innerHTML = '<div class="sheet-grip"></div>' + html;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    if (opts && opts.focus) {
      setTimeout(function () {
        var f = sheet.querySelector(opts.focus);
        if (f) { try { f.focus(); } catch (e) {} }
      }, 60);
    }
    if (opts && opts.after) setTimeout(function () { opts.after(sheet); }, 40);
  }
  function closeSheet(silent) {
    var overlay = $('#overlay');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
    if (!silent) $('#sheet').innerHTML = '';
  }

  /* -------------------------------------------------------- action wiring */
  document.addEventListener('click', function (ev) {
    var tgt = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!tgt) return;
    var act = tgt.getAttribute('data-act');
    var fn = ACT[act];
    if (!fn) return;
    if (tgt.tagName === 'A' && tgt.getAttribute('href') === '#') ev.preventDefault();
    try { fn(tgt, ev); } catch (e) {
      console.error('action ' + act, e);
      fatal('Tap failed: ' + act + ' — ' + ((e && e.message) || 'error'), 'tap Reload');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeSheet();
  });

  $('#overlay').addEventListener('click', function (ev) {
    if (ev.target.id === 'overlay') closeSheet();
  });

  ACT.closeSheet = function () { closeSheet(); };
  ACT.reloadApp = function () { location.reload(); };
  ACT.dismissStore = function () { var b = $('#storebar'); if (b) b.hidden = true; };

  ACT.toggleLang = function () {
    S.settings.lang = lang() === 'te' ? 'en' : 'te';
    save(true);
    render();
  };

  ACT.toggleTheme = function () {
    S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark';
    S.meta.themeChosen = true;
    save(true);
    applyChrome();
    render();
  };

  ACT.back = function () {
    if (history.length > 1) history.back();
    else go('home', true);
  };

  ACT.go = function (btn) {
    go(btn.getAttribute('data-to') || 'home');
  };

  /* ------------------------------------------------------------ install */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    installEvent = e;
    var b = document.getElementById('installTile');
    if (b) b.classList.remove('hidden');
  });

  ACT.install = function () {
    if (installEvent) {
      installEvent.prompt();
      installEvent.userChoice.then(function () { installEvent = null; });
      return;
    }
    var ua = navigator.userAgent || '';
    var ios = /iPad|iPhone|iPod/.test(ua);
    openSheet(
      '<h3>' + esc(t('install')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('installHint')) + '</p>' +
      '<div class="card flat" style="margin-top:14px">' +
      (ios
        ? '<p class="small">Safari → <b>Share</b> → <b>Add to Home Screen</b></p>'
        : '<p class="small">Chrome → <b>⋮</b> menu → <b>Add to Home screen</b> / <b>Install app</b></p>') +
      '</div>' +
      '<button class="btn btn-primary btn-block btn-lg" style="margin-top:14px" data-act="closeSheet">' + esc(t('done')) + '</button>'
    );
  };

  /* ======================================================================
     Screen: setup (business type, shop details, starter items)
     ====================================================================== */
  var setupStep = 1;
  var setupQuick = false;
  var setupGroup = 'daily';
  var setupErr = '';
  var setupErrField = '';

  function starterItems(typeKey) {
    var meta = typeMetaFor(typeKey);
    var prices = meta.prices || [];
    return meta.quick.map(function (name, i) {
      return {
        id: uid('it'), name: name, nameTe: '', price: prices[i] || 0,
        unit: meta.unit, mrp: 0, code: '', category: '', fav: true, created: Date.now(),
        gst: typeGst(typeKey), hsn: ''
      };
    });
  }

  SCREENS.setup = {
    render: function () {
      var step = setupStep;
      var bar = '<div class="steps">' +
        [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= step ? 'on' : '') + '"></i>'; }).join('') +
        '</div>';
      var head = '<div class="setup-hero">' +
        '<div class="logo">₹</div>' +
        '<h1>' + esc(step === 1 ? t('chooseType') : step === 2 ? t('whatYouSell') : step === 3 ? t('shopSetup') : t('yourShop')) + '</h1>' +
        '<p>' + esc(step === 1 ? t('yourData') : step === 2 ? t('pickHint') : step === 3 ? t('upiHint') : t('installHint')) + '</p>' +
        '</div>';

      if (step === 1) {
        var activeType = TYPES[S.settings.btype] ? S.settings.btype : 'kirana';
        if (!TYPES[S.settings.btype]) setupGroup = TYPES[activeType].group;
        var groups = GROUPS.map(function (g) {
          return '<button class="chip" data-act="setupGroup" data-group="' + g.key + '" aria-pressed="' + (setupGroup === g.key) + '">' +
            esc(g[lang()] || g.en) + '</button>';
        }).join('');
        var typeChips = typesInGroup(setupGroup).map(function (k) {
          var x = TYPES[k];
          return '<button class="chip typechip" data-act="setupType" data-type="' + k + '" aria-pressed="' +
            (S.settings.btype === k ? 'true' : 'false') + '">' +
            '<svg class="ic"><use href="#' + x.icon + '"/></svg>' + esc(x[lang()]) + '</button>';
        }).join('');
        var sh0 = S.settings.shop || {};
        return '<div class="view-inner">' + bar + head +
          '<div class="card qcard">' +
          '<div class="field" style="margin-top:0"><span>' + esc(t('shopName')) + ' *</span>' +
          '<input class="input input-lg' + (setupErrField === 'name' ? ' input-error' : '') + '" id="fShop" value="' + esc(sh0.name || '') + '" placeholder="Sri Lakshmi Kirana Store" autocomplete="organization">' +
          (setupErrField === 'name' ? '<p class="field-err">' + esc(setupErr) + '</p>' : '') + '</div>' +
          '<div class="inline-2">' +
          '<div class="field"><span>' + esc(t('phone')) + '</span>' +
          '<input class="input" id="fPhone" type="tel" inputmode="numeric" value="' + esc(sh0.phone || '') + '" placeholder="98765 43210" autocomplete="tel"></div>' +
          '<div class="field"><span>' + esc(t('upiId')) + '</span>' +
          '<input class="input' + (setupErrField === 'upi' ? ' input-error' : '') + '" id="fUpi" value="' + esc(sh0.upi || '') + '" placeholder="shopname@okicici" autocapitalize="off" spellcheck="false"></div>' +
          '</div>' +
          (setupErrField === 'upi' ? '<p class="field-err">' + esc(setupErr) + '</p>' : '') +
          '<p class="input-hint">' + esc(t('quickHint')) + '</p>' +
          '</div>' +
          '<div class="section-title" style="margin-top:16px">' + esc(t('shopType')) + '</div>' +
          '<div class="chiprow" style="margin-bottom:8px">' + groups + '</div>' +
          '<div class="typechips">' + typeChips + '</div>' +
          '<div class="field"><span>' + esc(t('language')) + '</span>' +
          '<div class="seg">' +
          '<button data-act="setupLang" data-lang="en" aria-pressed="' + (lang() === 'en') + '">English</button>' +
          '<button data-act="setupLang" data-lang="te" aria-pressed="' + (lang() === 'te') + '">తెలుగు</button>' +
          '</div></div>' +
          '<div class="actionbar">' +
          '<button class="btn btn-primary btn-block btn-lg" data-act="setupQuickStart">' + esc(t('startBilling')) + '</button>' +
          '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-act="setupItems">' + esc(t('pickItems')) + '</button>' +
          '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:6px" data-act="setupDetails">' + esc(t('moreDetails')) + '</button>' +
          '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:6px" data-act="setupSkip">' + esc(t('skipSetup')) + '</button>' +
          '<a class="btn btn-ghost btn-block btn-sm" style="margin-top:6px" href="?demo=1">' + esc(t('seeDemo')) + '</a>' +
          '</div>' +
          '</div>';
      }

      if (step === 2) {
        ensurePickList();
        var picked = setupPick.filter(function (x) { return x.on; }).length;
        var rows = setupPick.map(function (x, i) {
          return '<div class="lrow pickrow">' +
            '<button class="tickbox' + (x.on ? ' on' : '') + '" data-act="setupPick" data-i="' + i + '" aria-pressed="' + (x.on ? 'true' : 'false') + '" aria-label="' + esc(x.name) + '">' +
            '<svg class="ic"><use href="#i-check"/></svg></button>' +
            '<span class="lmain"><b>' + esc(x.name) + '</b>' + (x.own ? '<small>' + esc(t('addOwn')) + '</small>' : '') + '</span>' +
            '<span class="rate-input"><span>₹</span>' +
            '<input type="number" inputmode="decimal" step="1" data-sug="' + i + '" value="' + esc(x.price) + '" placeholder="0"></span>' +
            (x.own ? '<button class="cdel" data-act="setupDropOwn" data-i="' + i + '" aria-label="' + esc(t('delete')) + '"><svg class="ic"><use href="#i-trash"/></svg></button>' : '') +
            '</div>';
        }).join('');
        return '<div class="view-inner">' + bar + head +
          '<div class="row between" style="margin-bottom:6px"><span class="badge brand">' + esc(TYPES[S.settings.btype || 'kirana'][lang()]) + '</span>' +
          '<span class="small muted">' + picked + ' ' + esc(t('ticked')) + '</span></div>' +
          '<div class="list picklist">' + rows + '</div>' +
          '<div class="card" style="margin-top:12px">' +
          '<div class="inline-2">' +
          '<div class="field" style="margin-top:0"><span>' + esc(t('ownItemName')) + '</span>' +
          '<input class="input" id="ownName" placeholder="' + esc(TYPES[S.settings.btype || 'kirana'].quick[0]) + '"></div>' +
          '<div class="field" style="margin-top:0"><span>' + esc(t('price')) + '</span>' +
          '<input class="input" id="ownRate" type="number" inputmode="decimal" placeholder="0"></div>' +
          '</div>' +
          '<button class="btn btn-block btn-sm" data-act="setupAddOwn">' + esc(t('addOwn')) + '</button>' +
          '</div>' +
          (picked ? '' : '<p class="field-err">' + esc(t('noneTicked')) + '</p>') +
          '<div class="actionbar">' +
          '<div class="btn-row">' +
          '<button class="btn" data-act="setupBack">' + esc(t('back')) + '</button>' +
          '<button class="btn btn-primary" data-act="setupNext">' + esc(t('next')) + '</button>' +
          '</div>' +
          '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-act="setupSkip">' + esc(t('skipSetup')) + '</button>' +
          '</div></div>';
      }

      if (step === 3) {
        var sh = S.settings.shop || {};
        return '<div class="view-inner">' + bar + head +
          '<div class="field"><span>' + esc(t('shopName')) + ' *</span>' +
          '<input class="input input-lg' + (setupErrField === 'name' ? ' input-error' : '') + '" id="fShop" value="' + esc(sh.name || '') + '" placeholder="Sri Lakshmi Kirana Store" autocomplete="organization">' +
          (setupErrField === 'name' ? '<p class="field-err">' + esc(setupErr) + '</p>' : '') + '</div>' +
          '<div class="field"><span>' + esc(t('ownerName')) + '</span>' +
          '<input class="input" id="fOwner" value="' + esc(sh.owner || '') + '" placeholder="' + esc(S.settings.lang === 'te' ? 'మీ పేరు' : 'Your name') + '" autocomplete="name"></div>' +
          '<div class="field"><span>' + esc(t('phone')) + '</span>' +
          '<input class="input" id="fPhone" type="tel" inputmode="numeric" value="' + esc(sh.phone || '') + '" placeholder="98765 43210" autocomplete="tel"></div>' +
          '<div class="field"><span>' + esc(t('address')) + '</span>' +
          '<input class="input" id="fAddr" value="' + esc(sh.address || '') + '" placeholder="' + esc(S.settings.lang === 'te' ? 'ఊరు, ప్రాంతం' : 'Area, town') + '"></div>' +
          '<div class="field"><span>' + esc(t('upiId')) + '</span>' +
          '<input class="input' + (setupErrField === 'upi' ? ' input-error' : '') + '" id="fUpi" value="' + esc(sh.upi || '') + '" placeholder="shopname@okicici" autocapitalize="off" spellcheck="false">' +
          (setupErrField === 'upi' ? '<p class="field-err">' + esc(setupErr) + '</p>' : '') +
          '<p class="input-hint">' + esc(t('upiHint')) + '</p></div>' +
          '<div class="actionbar">' +
          '<div class="btn-row">' +
          '<button class="btn" data-act="setupBack">' + esc(t('back')) + '</button>' +
          '<button class="btn btn-primary" data-act="setupNext">' + esc(t('next')) + '</button>' +
          '</div>' +
          '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-act="setupSkip">' + esc(t('skipSetup')) + '</button>' +
          '</div></div>';
      }

      var count = S.items.length;
      return '<div class="view-inner">' + bar + head +
        '<div class="card">' +
        '<div class="row between"><b>' + esc(S.settings.shop.name || '') + '</b>' +
        '<span class="badge brand">' + esc(S.settings.btype ? TYPES[S.settings.btype][lang()] : '') + '</span></div>' +
        '<p class="small muted" style="margin-top:6px">' + esc(S.settings.shop.upi || t('upiMissing')) + '</p>' +
        '</div>' +
        '<div class="card" style="margin-top:12px">' +
        '<div class="row between"><span>' + esc(t('items')) + '</span><b>' + num(count) + '</b></div>' +
        '<p class="small muted" style="margin-top:6px">' + esc(t('stockHint')) + '</p>' +
        '</div>' +
        '<div class="actionbar">' +
        '<button class="btn btn-primary btn-block btn-lg" data-act="setupFinish">' + esc(t('start')) + '</button>' +
        '<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-act="setupBack">' + esc(t('back')) + '</button>' +
        '</div>' +
        '</div>';
    }
  };

  var SETUP_FIELDS = { fShop: 'name', fOwner: 'owner', fPhone: 'phone', fAddr: 'address', fUpi: 'upi' };
  function captureSetupFields() {
    Object.keys(SETUP_FIELDS).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) {
        S.settings.shop[SETUP_FIELDS[id]] = String(node.value || '');
      }
    });
  }
  document.addEventListener('input', function (ev) {
    var id = ev.target && ev.target.id;
    if (id && SETUP_FIELDS[id]) {
      S.settings.shop[SETUP_FIELDS[id]] = String(ev.target.value || '');
    }
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter') return;
    var id = ev.target && ev.target.id;
    if (!id || !SETUP_FIELDS[id]) return;
    ev.preventDefault();
    if (setupStep === 3) ACT.setupFinish(); else ACT.setupNext();
  });

  ACT.setupGroup = function (btn) {
    setupGroup = btn.getAttribute('data-group');
    var chips = document.querySelectorAll('[data-act="setupGroup"]');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed', chips[i] === btn ? 'true' : 'false');
    }
    var grid = document.querySelector('.typechips') || document.querySelector('.btype-grid');
    if (!grid) return;
    var isChips = grid.classList.contains('typechips');
    var html = Object.keys(TYPES).filter(function (k) { return TYPES[k].group === setupGroup; }).map(function (k) {
      var x = TYPES[k];
      if (isChips) {
        return '<button class="chip typechip" data-act="setupType" data-type="' + k + '" aria-pressed="' +
          (S.settings.btype === k ? 'true' : 'false') + '">' +
          '<svg class="ic"><use href="#' + x.icon + '"/></svg>' + esc(x[lang()]) + '</button>';
      }
      return '<button class="btype" data-act="setupType" data-type="' + k + '" aria-pressed="' +
        (S.settings.btype === k ? 'true' : 'false') + '">' +
        '<span class="bt-ic"><svg class="ic"><use href="#' + x.icon + '"/></svg></span>' +
        '<b>' + esc(x[lang()]) + '</b>' +
        '<small>' + esc(lang() === 'te' ? x.blurbTe : x.blurbEn) + '</small></button>';
    }).join('');
    grid.innerHTML = html;
  };

  ACT.setupType = function (btn) {
    S.settings.btype = btn.getAttribute('data-type');
    save();
    var cards = document.querySelectorAll('[data-act="setupType"]');
    for (var i = 0; i < cards.length; i++) {
      cards[i].setAttribute('aria-pressed', cards[i] === btn ? 'true' : 'false');
    }
  };

  var setupPick = null;
  var setupPickType = '';

  function ensurePickList() {
    var key = S.settings.btype || 'kirana';
    if (setupPick && setupPickType === key) return;
    setupPickType = key;
    var meta = typeMetaFor(key);
    setupPick = meta.quick.map(function (name, i) {
      return { name: name, price: (meta.prices || [])[i] || 0, on: true, own: false };
    });
  }

  ACT.setupPick = function (btn) {
    ensurePickList();
    var i = Number(btn.getAttribute('data-i'));
    if (!setupPick[i]) return;
    setupPick[i].on = !setupPick[i].on;
    btn.classList.toggle('on', setupPick[i].on);
    btn.setAttribute('aria-pressed', setupPick[i].on ? 'true' : 'false');
    var counter = document.querySelector('.view-inner .row.between .small.muted');
    if (counter) {
      var n2 = setupPick.filter(function (x) { return x.on; }).length;
      counter.textContent = n2 + ' ' + t('ticked');
    }
    var warn = document.querySelector('.view-inner > .field-err');
    if (warn && setupPick.some(function (x) { return x.on; })) warn.remove();
  };

  ACT.setupAddOwn = function () {
    ensurePickList();
    var nm = (($('#ownName') || {}).value || '').trim();
    var rt = round2((($('#ownRate') || {}).value || 0));
    if (!nm) { toast(t('ownItemName') + ' — ' + t('required')); return; }
    setupPick.push({ name: nm, price: rt, on: true, own: true });
    save();
    render();
  };

  ACT.setupDropOwn = function (btn) {
    ensurePickList();
    var i = Number(btn.getAttribute('data-i'));
    setupPick = setupPick.filter(function (x, k) { return k !== i; });
    render();
  };

  document.addEventListener('input', function (ev) {
    var el2 = ev.target;
    if (!el2 || !el2.getAttribute) return;
    var idx = el2.getAttribute('data-sug');
    if (idx == null || !setupPick) return;
    var rec = setupPick[Number(idx)];
    if (rec) rec.price = el2.value;
  });

  function buildItemsFromPicks() {
    ensurePickList();
    var meta = typeMetaFor(S.settings.btype || 'kirana');
    var have = {};
    S.items.forEach(function (it) { have[String(it.name || '').toLowerCase()] = 1; });
    setupPick.filter(function (x) { return x.on; }).forEach(function (x) {
      var k = String(x.name).toLowerCase();
      if (have[k]) return;
      have[k] = 1;
      S.items.push({
        id: uid('it'), name: x.name, nameTe: '', price: round2(x.price),
        unit: meta.unit, mrp: 0, code: '', category: '', fav: true, created: Date.now(), stock: null,
        gst: typeGst(S.settings.btype || 'kirana'), hsn: ''
      });
    });
  }

  ACT.setupLang = function (btn) {
    S.settings.lang = btn.getAttribute('data-lang') === 'te' ? 'te' : 'en';
    save();
    render();
  };

  ACT.setupNext = function () {
    if (setupStep === 1) {
      if (!S.settings.btype) S.settings.btype = 'kirana';
      setupStep = 2;
      setupErr = '';
      setupErrField = '';
      save();
      render();
      return;
    }
    if (setupStep === 2) {
      buildItemsFromPicks();
      if (setupQuick) {
        setupQuick = false;
        setupErr = '';
        setupErrField = '';
        save(true);
        markOnboarded();
        return;
      }
      setupStep = 3;
      setupErr = '';
      setupErrField = '';
      save(true);
      render();
      return;
    }
    if (setupStep === 3) {
      captureSetupFields();
      var name = String(S.settings.shop.name || '').trim();
      if (!name) {
        setupErrField = 'name';
        setupErr = t('shopName') + ' ' + t('required');
        render();
        focusSetupField('fShop');
        return;
      }
      var upi = String(S.settings.shop.upi || '').trim();
      if (upi && upi.indexOf('@') < 0) {
        setupErrField = 'upi';
        setupErr = t('upiId') + ' — ' + t('upiHint');
        render();
        focusSetupField('fUpi');
        return;
      }
      setupErrField = '';
      S.settings.shop = {
        name: name,
        owner: (($('#fOwner') || {}).value || '').trim(),
        phone: (($('#fPhone') || {}).value || '').trim(),
        address: (($('#fAddr') || {}).value || '').trim(),
        upi: upi,
        gstin: S.settings.shop.gstin || ''
      };
      save(true);
      setupStep = 4;
      setupErr = '';
      render();
      return;
    }
    ACT.setupFinish();
  };

  ACT.setupSkip = function () {
    if (!S.settings.btype) S.settings.btype = 'kirana';
    setupErr = '';
    setupErrField = '';
    markOnboarded();
  };

  function focusSetupField(id) {
    setTimeout(function () {
      var f = document.getElementById(id);
      if (!f) return;
      try { f.scrollIntoView({ block: 'center' }); } catch (e) { f.scrollIntoView(); }
      try { f.focus(); } catch (e) {}
    }, 80);
  }

  ACT.setupBack = function () {
    if (setupStep > 1) { setupStep -= 1; setupErr = ''; setupErrField = ''; render(); }
  };

  ACT.setupFinish = function () {
    markOnboarded();
  };

  /* First run: finish onboarding, land on home, and show the three steps once. */
  function markOnboarded() {
    S.settings.onboarded = true;
    var firstTime = !S.settings.guideSeen;
    S.settings.guideSeen = true;
    save(true);
    setupStep = 1;
    setupQuick = false;
    go('home', true);
    if (firstTime) setTimeout(function () { openSheet(guideHtml()); }, 420);
    else toast(t('saved'));
  }

  /* One short setup screen: type + name + phone + UPI, then straight to billing. */
  ACT.setupQuickStart = function () {
    if (!S.settings.btype) S.settings.btype = 'kirana';
    captureSetupFields();
    var name = String(S.settings.shop.name || '').trim();
    if (!name) {
      setupErrField = 'name';
      setupErr = t('nameNeeded');
      render();
      focusSetupField('fShop');
      return;
    }
    var upi = String(S.settings.shop.upi || '').trim();
    if (upi && upi.indexOf('@') < 0) {
      setupErrField = 'upi';
      setupErr = t('upiId') + ' — ' + t('upiHint');
      render();
      focusSetupField('fUpi');
      return;
    }
    S.settings.shop.name = name;
    S.settings.shop.upi = upi;
    setupErr = '';
    setupErrField = '';
    save(true);
    markOnboarded();
  };

  ACT.setupItems = function () {
    captureSetupFields();
    setupQuick = true;
    setupStep = 2;
    setupErr = '';
    setupErrField = '';
    save(true);
    render();
  };

  ACT.setupDetails = function () {
    captureSetupFields();
    setupQuick = false;
    setupStep = 3;
    setupErr = '';
    setupErrField = '';
    render();
  };

  /* The three-step guide, shown once and reopened from the ? button. */
  function guideHtml() {
    return '<div class="guide-head">' +
      '<span class="guide-ic"><svg class="ic"><use href="#i-bulb"/></svg></span>' +
      '<div><h3>' + esc(t('howToBill')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('threeSteps')) + '</p></div></div>' +
      '<ol class="gsteps">' +
      '<li class="gstep"><span class="gnum">1</span><span><b>' + esc(t('gs1')) + '</b>' +
      '<small>' + esc(t('gs1s')) + '</small></span></li>' +
      '<li class="gstep"><span class="gnum">2</span><span><b>' + esc(t('gs2')) + '</b>' +
      '<small>' + esc(t('gs2s')) + '</small></span></li>' +
      '<li class="gstep"><span class="gnum">3</span><span><b>' + esc(t('gs3')) + '</b>' +
      '<small>' + esc(t('gs3s')) + '</small></span></li>' +
      '</ol>' +
      '<div class="guide-tip">' + esc(t('guideTip')) + '</div>' +
      '<button class="btn btn-primary btn-block btn-lg" style="margin-top:14px" data-act="closeSheet">' +
      esc(t('gotIt')) + '</button>';
  }

  ACT.openGuide = function () { openSheet(guideHtml()); };

  /* ======================================================================
     Screen: home
     ====================================================================== */
  function billsOfDay(key) {
    return S.bills.filter(function (b) { return dayKey(b.ts) === key; });
  }
  function dayTotals(key) {
    var out = { total: 0, cash: 0, upi: 0, credit: 0, count: 0, items: 0 };
    billsOfDay(key).forEach(function (b) {
      out.total += n(b.total);
      out.count += 1;
      out.cash += n(b.pay && b.pay.cash);
      out.upi += n(b.pay && b.pay.upi);
      out.credit += n(b.pay && b.pay.credit);
      (b.items || []).forEach(function (l) { out.items += n(l.qty); });
    });
    return out;
  }
  function outstanding() {
    var bal = {};
    S.ledger.forEach(function (e) {
      if (!e.customerId) return;
      bal[e.customerId] = (bal[e.customerId] || 0) + (e.type === 'credit' ? n(e.amount) : -n(e.amount));
    });
    var total = 0;
    Object.keys(bal).forEach(function (k) { if (bal[k] > 0) total += bal[k]; });
    return { byCustomer: bal, total: total };
  }

  SCREENS.home = {
    render: function () {
      var today = dayKey();
      var d = dayTotals(today);
      var out = outstanding();
      var recent = S.bills.slice().sort(function (a, b) { return b.ts - a.ts; }).slice(0, 4);
      var typeKey = S.settings.btype || 'kirana';
      var meta = typeMetaFor(typeKey);
      var shop = S.settings.shop || {};
      var isFirst = !S.bills.length;
      var shopName = String(shop.name || '').trim() || t('yourShop');
      var typeLabel = meta ? meta[lang()] || meta.en : '';
      var counterLabel = [typeLabel, S.settings.counterName || ''].filter(Boolean).join(' · ');

      var tiles = [
        { act: 'go', to: 'items', icon: 'i-box', c: 1, title: t('items'), sub: num(S.items.length) + ' ' + t('itemsCount') },
        { act: 'go', to: 'credit', icon: 'i-users', c: 2, title: t('credit'), sub: money(out.total) + ' ' + t('owes') },
        { act: 'go', to: 'dayend', icon: 'i-chart', c: 3, title: t('dayEnd'), sub: t('todaySales') },
        (meta && meta.rateBoard)
          ? { act: 'go', to: 'rates', icon: 'i-store', c: 4, title: t('rates'), sub: t('todaysRates') }
          : { act: 'go', to: 'settings', icon: 'i-settings', c: 4, title: t('settings'), sub: t('yourShop') },
        { act: 'install', icon: 'i-download', c: 5, title: t('install'), sub: t('offlineReady') }
      ];

      var tilesHtml = tiles.map(function (x) {
        return '<button class="tile" data-c="' + x.c + '" data-act="' + x.act + '"' + (x.to ? ' data-to="' + x.to + '"' : '') + '>' +
          '<span class="tile-ic"><svg class="ic"><use href="#' + x.icon + '"/></svg></span>' +
          '<span><b>' + esc(x.title) + '</b><small>' + esc(x.sub) + '</small></span></button>';
      }).join('');

      var stepsHtml = '<ol class="gsteps">' +
        '<li class="gstep"><span class="gnum">1</span><span><b>' + esc(t('gs1')) + '</b>' +
        '<small>' + esc(t('gs1s')) + '</small></span></li>' +
        '<li class="gstep"><span class="gnum">2</span><span><b>' + esc(t('gs2')) + '</b>' +
        '<small>' + esc(t('gs2s')) + '</small></span></li>' +
        '<li class="gstep"><span class="gnum">3</span><span><b>' + esc(t('gs3')) + '</b>' +
        '<small>' + esc(t('gs3s')) + '</small></span></li>' +
        '</ol>';

      var lowList = S.items.filter(function (it) { return it.stock != null && n(it.stock) <= n(S.settings.lowStock || 5); });
      var lowStockHtml = lowList.length
        ? '<button class="card lowcard" style="margin-top:14px" data-act="go" data-to="items">' +
          '<div class="row between"><b>' + esc(t('lowStockTitle')) + ' · ' + lowList.length + '</b>' +
          '<span class="badge danger">' + esc(t('lowStock')) + '</span></div>' +
          '<p class="small muted" style="margin-top:6px">' +
          esc(lowList.slice(0, 3).map(function (it) { return it.name; }).join(', ') + (lowList.length > 3 ? '…' : '')) +
          '</p></button>'
        : '';

      var recentHtml = recent.length
        ? '<div class="list">' + recent.map(function (b) {
            var mode = b.pay && b.pay.mode;
            var badge = mode === 'credit' ? 'danger' : mode === 'split' ? 'gold' : mode === 'upi' ? 'gold' : 'ok';
            return '<button class="lrow" data-act="openBill" data-id="' + esc(b.id) + '">' +
              '<span class="avatar">' + esc((b.customerName || t('bill')).slice(0, 1).toUpperCase()) + '</span>' +
              '<span class="lmain"><b>' + esc(b.customerName || itemsLabel((b.items || []).length)) + '</b>' +
              '<small>' + esc(timeLabel(b.ts)) + ' · ' + esc((b.items || []).length + ' ' + t('itemsCount')) + ' · ' + esc(t(mode === 'credit' ? 'onCredit' : mode)) + '</small></span>' +
              '<span class="lend">' + esc(money(b.total)) + '<small>' + esc('#' + b.no) + '</small></span>' +
              '</button>';
          }).join('') + '</div>'
        : '<div class="empty"><b>' + esc(t('noBills')) + '</b>' + esc(t('start')) + '</div>';

      var heroHtml = isFirst
        ? '<div class="firstcard">' +
            '<span class="fc-badge">' + esc(t('threeSteps')) + '</span>' +
            '<h2>' + esc(t('firstBill')) + '</h2>' +
            '<p class="fc-sub">' + esc(t('firstBillSub')) + '</p>' +
            stepsHtml +
          '</div>'
        : '<div class="card card-hero hero2">' +
            '<div class="row between"><span class="hero-label">' + esc(t('todaySales')) + '</span>' +
            '<span class="hero-date">' + esc(dayLabel(today)) + '</span></div>' +
            '<div class="hero-amount num"><span class="cur">₹</span>' + esc(num(round2(d.total))) + '</div>' +
            '<div class="hero-grid">' +
            '<div class="hero-cell"><span>' + esc(t('bills')) + '</span><b class="num">' + num(d.count) + '</b></div>' +
            '<div class="hero-cell"><span>' + esc(t('cash')) + '</span><b class="num">' + esc(money(d.cash)) + '</b></div>' +
            '<div class="hero-cell"><span>' + esc(t('upi')) + '</span><b class="num">' + esc(money(d.upi)) + '</b></div>' +
            '</div></div>';

      return '<div class="view-inner home">' +
        '<div class="hello"><div class="hello-main">' +
        '<p class="hello-k">' + esc(t('todayLabel')) + ' · ' + esc(dayLabel(today)) + '</p>' +
        '<h1 class="hello-t">' + esc(shopName) + '</h1>' +
        '<p class="hello-s">' + esc(counterLabel || t('yourShop')) + '</p>' +
        '</div></div>' +

        heroHtml +

        '<button class="cta-bill" data-act="newBill">' +
        '<span class="cta-ic"><svg class="ic"><use href="#i-plus"/></svg></span>' +
        esc(t('newBillShort')) + '</button>' +
        (isFirst ? '<p class="cta-hint">' + esc(t('gs1')) + '</p>' : '') +

        lowStockHtml +
        '<div class="tiles">' + tilesHtml + '</div>' +

        '<div class="row between" style="margin-top:20px">' +
        '<h2 class="page-title" style="font-size:16px">' + esc(t('billHistory')) + '</h2>' +
        '<button class="btn btn-ghost btn-sm" data-act="go" data-to="dayend">' + esc(t('viewAll')) + '</button>' +
        '</div>' + recentHtml +
        '</div>';
    }
  };

  ACT.newBill = function () {
    cart = [];
    billDisc = 0;
    billCtx = { table: '', kind: 'dine', note: '' };
    go('bill');
  };

  /* ======================================================================
     Screen: items
     ====================================================================== */
  function itemRow(it) {
    return '<button class="lrow" data-act="editItem" data-id="' + esc(it.id) + '">' +
      '<span class="avatar">' + esc((it.name || '?').slice(0, 1).toUpperCase()) + '</span>' +
      '<span class="lmain"><b>' + esc(it.name) + '</b>' +
      '<small>' + esc([it.category, it.code].filter(Boolean).join(' · ') || t('allItems')) + '</small></span>' +
      '<span class="lend num">' + esc(money(it.price)) +
      '<small>' + esc('/ ' + (it.unit || TYPES[S.settings.btype || 'kirana'].unit)) + '</small>' +
      (it.stock == null ? '' : '<small class="' + (n(it.stock) <= 0 ? 'stock-out' : n(it.stock) <= n(S.settings.lowStock || 5) ? 'stock-low' : '') + '">' +
        esc(n(it.stock) <= 0 ? t('outOfStock') : round2(it.stock) + ' ' + t('itemsLeft')) + '</small>') +
      '</span>' +
      '</button>';
  }

  SCREENS.items = {
    render: function () {
      var q = SCREENS.items._q || '';
      var list = S.items.slice().sort(function (a, b) {
        return (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || String(a.name).localeCompare(String(b.name));
      });
      if (q) {
        var needle = q.toLowerCase();
        list = list.filter(function (it) {
          return (it.name || '').toLowerCase().indexOf(needle) >= 0 ||
            (it.code || '').toLowerCase().indexOf(needle) >= 0 ||
            (it.category || '').toLowerCase().indexOf(needle) >= 0;
        });
      }
      return '<div class="view-inner">' +
        '<div class="row between"><div><h1 class="page-title">' + esc(t('items')) + '</h1>' +
        '<p class="page-sub">' + esc(num(S.items.length) + ' ' + t('itemsCount')) + '</p></div>' +
        '<button class="btn btn-primary btn-sm" data-act="newItem"><svg class="ic"><use href="#i-plus"/></svg>' + esc(t('add')) + '</button></div>' +
        '<div class="field" style="margin-top:12px"><div class="input-wrap">' +
        '<svg class="ic"><use href="#i-search"/></svg>' +
        '<input class="input" id="itemSearch" data-filter="items" placeholder="' + esc(t('search')) + '" value="' + esc(q) + '" autocomplete="off">' +
        '</div></div>' +
        (list.length
          ? '<div class="list">' + list.map(itemRow).join('') + '</div>'
          : '<div class="empty"><b>' + esc(q ? t('noData') : t('noItems')) + '</b>' +
            (q ? '' : '<button class="btn btn-gold btn-sm" style="margin-top:12px" data-act="seedItems">' + esc(t('add')) + ' ' + esc(TYPES[S.settings.btype || 'kirana'][lang()]) + ' ' + esc(t('items')) + '</button>') +
            '</div>') +
        '</div>';
    }
  };

  document.addEventListener('input', function (ev) {
    var input = ev.target;
    if (!input || !input.getAttribute) return;
    var f = input.getAttribute('data-filter');
    if (f === 'items') {
      SCREENS.items._q = input.value;
      var q = input.value.toLowerCase().trim();
      var rows = document.querySelectorAll('#view .list .lrow');
      rows.forEach(function (row) {
        var hay = (row.textContent || '').toLowerCase();
        row.style.display = !q || hay.indexOf(q) >= 0 ? '' : 'none';
      });
    }
    if (f === 'billItems') {
      var q2 = input.value.toLowerCase().trim();
      document.querySelectorAll('#view .itemgrid .itemcard').forEach(function (card) {
        var hay = (card.getAttribute('data-name') || '').toLowerCase();
        card.style.display = !q2 || hay.indexOf(q2) >= 0 ? '' : 'none';
      });
    }
  });

  ACT.seedItems = function () {
    var type = S.settings.btype || 'kirana';
    var have = {};
    S.items.forEach(function (it) { have[(it.name || '').toLowerCase()] = 1; });
    var added = 0;
    starterItems(type).forEach(function (it) {
      if (!have[(it.name || '').toLowerCase()]) { S.items.push(it); added += 1; }
    });
    save(true);
    toast(added + ' ' + t('items'));
    render();
  };

  ACT.newItem = function () { openItemSheet(null); };
  ACT.editItem = function (btn) {
    var it = S.items.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
    if (it) openItemSheet(it);
  };

  function openItemSheet(it) {
    var isNew = !it;
    it = it || { id: '', name: '', price: '', unit: TYPES[S.settings.btype || 'kirana'].unit, category: '', mrp: '', code: '', fav: true };
    openSheet(
      '<h3>' + esc(isNew ? t('newItem') : t('edit')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('stockHint')) + '</p>' +
      '<div class="field"><span>' + esc(t('name')) + ' *</span>' +
      '<input class="input input-lg" id="itName" value="' + esc(it.name) + '" placeholder="' + esc(TYPES[S.settings.btype || 'kirana'].quick[0]) + '"></div>' +
      '<div class="inline-2">' +
      '<div class="field"><span>' + esc(t('price')) + '</span>' +
      '<input class="input" id="itPrice" type="number" inputmode="decimal" step="0.01" value="' + esc(it.price) + '" placeholder="0"></div>' +
      '<div class="field"><span>' + esc(t('unit')) + '</span>' +
      '<input class="input" id="itUnit" value="' + esc(it.unit) + '" placeholder="pcs / kg / plate"></div>' +
      '</div>' +
      '<div class="inline-2">' +
      '<div class="field"><span>' + esc(t('category')) + '</span>' +
      '<input class="input" id="itCat" value="' + esc(it.category || '') + '" placeholder="' + esc(t('veg')) + '"></div>' +
      '<div class="field"><span>' + esc(t('code')) + '</span>' +
      '<input class="input" id="itCode" value="' + esc(it.code || '') + '" inputmode="numeric" placeholder="8901234567890"></div>' +
      '</div>' +
      (typeMeta().fields.indexOf('batch') >= 0
        ? '<div class="inline-2">' +
          '<div class="field"><span>' + esc(t('batch')) + '</span>' +
          '<input class="input" id="itBatch" value="' + esc(it.batch || '') + '" placeholder="B-1042"></div>' +
          '<div class="field"><span>' + esc(t('expiry')) + '</span>' +
          '<input class="input" id="itExpiry" type="month" value="' + esc(it.expiry || '') + '"></div>' +
          '</div>'
        : '') +
      (typeMeta().fields.indexOf('size') >= 0
        ? '<div class="inline-2">' +
          '<div class="field"><span>' + esc(t('size')) + '</span>' +
          '<input class="input" id="itSize" value="' + esc(it.size || '') + '" placeholder="' + esc(typeMeta().key === 'tiles' ? '600x600 mm' : typeMeta().key === 'footwear' ? 'UK 8' : 'M / L / XL') + '"></div>' +
          (typeMeta().fields.indexOf('color') >= 0
            ? '<div class="field"><span>' + esc(t('colour')) + '</span>' +
              '<input class="input" id="itColor" value="' + esc(it.color || '') + '" placeholder="' + esc(t('colour')) + '"></div>'
            : '') +
          '</div>'
        : '') +
      (typeMeta().fields.indexOf('serial') >= 0
        ? '<div class="field"><span>' + esc(t('serial')) + '</span>' +
          '<input class="input" id="itSerial" value="' + esc(it.serial || '') + '" inputmode="numeric" placeholder="356789012345678"></div>'
        : '') +
      '<div class="inline-2">' +
      '<div class="field"><span>' + esc(t('gstRate')) + '</span>' +
      '<select class="input" id="itGst">' + GST_RATES.map(function (r) {
        var cur = it.gst != null ? n(it.gst) : typeGst(S.settings.btype || 'kirana');
        return '<option value="' + r + '"' + (n(cur) === r ? ' selected' : '') + '>' + r + '%</option>';
      }).join('') + '</select></div>' +
      '<div class="field"><span>' + esc(t('hsn')) + '</span>' +
      '<input class="input" id="itHsn" value="' + esc(it.hsn || '') + '" inputmode="numeric" placeholder="' + esc('0401') + '"></div>' +
      '</div>' +
      '<div class="field"><span>' + esc(t('stockOptional')) + '</span>' +
      '<input class="input" id="itStock" type="number" inputmode="decimal" step="1" value="' + esc(it.stock == null ? '' : it.stock) + '" placeholder="">' +
      '<p class="input-hint">' + esc(t('stockHintItem')) + '</p></div>' +
      '<div class="btn-row" style="margin-top:16px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="saveItem" data-id="' + esc(it.id) + '">' + esc(t('save')) + '</button>' +
      '</div>' +
      (isNew ? '' : '<button class="btn btn-danger btn-block" style="margin-top:10px" data-act="deleteItem" data-id="' + esc(it.id) + '">' + esc(t('delete')) + '</button>'),
      { focus: '#itName' }
    );
  }

  ACT.saveItem = function (btn) {
    var id = btn.getAttribute('data-id');
    var name = (($('#itName') || {}).value || '').trim();
    if (!name) { toast(t('name') + ' — ' + t('required')); return; }
    var payload = {
      name: name,
      price: round2((($('#itPrice') || {}).value || 0)),
      unit: (($('#itUnit') || {}).value || '').trim() || 'pcs',
      category: (($('#itCat') || {}).value || '').trim(),
      code: (($('#itCode') || {}).value || '').trim()
    };
    ['itBatch', 'itExpiry', 'itSize', 'itColor', 'itSerial'].forEach(function (id) {
      var node = document.getElementById(id);
      if (!node) return;
      var key = { itBatch: 'batch', itExpiry: 'expiry', itSize: 'size', itColor: 'color', itSerial: 'serial' }[id];
      payload[key] = String(node.value || '').trim();
    });
    var gstNode = document.getElementById('itGst');
    payload.gst = gstNode ? n(gstNode.value) : typeGst(S.settings.btype || 'kirana');
    payload.hsn = (($('#itHsn') || {}).value || '').trim();
    var stockNode = document.getElementById('itStock');
    payload.stock = stockNode && String(stockNode.value).trim() !== '' ? round2(stockNode.value) : null;
    if (id) {
      S.items = S.items.map(function (x) { return x.id === id ? Object.assign({}, x, payload) : x; });
    } else {
      S.items.push(Object.assign({ id: uid('it'), fav: true, mrp: 0, created: Date.now() }, payload));
    }
    save(true);
    closeSheet();
    toast(t('saved'));
    render();
  };

  ACT.deleteItem = function (btn) {
    var id = btn.getAttribute('data-id');
    if (!confirm(t('confirmDelete'))) return;
    S.items = S.items.filter(function (x) { return x.id !== id; });
    save(true);
    closeSheet();
    render();
  };

  /* ======================================================================
     Screen: daily rate board (vegetable market)
     ====================================================================== */
  SCREENS.rates = {
    render: function () {
      var key = dayKey();
      var board = S.rates[key] || {};
      var prevKey = Object.keys(S.rates).filter(function (k) { return k < key; }).sort().pop();
      var prev = prevKey ? S.rates[prevKey] : {};
      ratesDraft = {};
      var rows = S.items.map(function (it) {
        var val = board[it.id] != null ? board[it.id] : (prev[it.id] != null ? prev[it.id] : '');
        ratesDraft[it.id] = val;
        return '<div class="lrow" style="gap:8px">' +
          '<span class="lmain"><b>' + esc(it.name) + '</b><small>' + esc(t('perKg')) + (prev[it.id] != null && board[it.id] == null ? ' · ' + t('rateFor') + ' ' + money(prev[it.id]) : '') + '</small></span>' +
          '<span class="rate-input"><span>₹</span><input type="number" inputmode="decimal" step="1" data-rate="' + esc(it.id) + '" value="' + esc(val) + '" placeholder="0"></span>' +
          '</div>';
      }).join('');
      return '<div class="view-inner">' +
        '<div class="row between"><div><h1 class="page-title">' + esc(t('rates')) + '</h1>' +
        '<p class="page-sub">' + esc(dayLabel(key)) + '</p></div>' +
        '<span class="badge gold">' + esc(t('perKg')) + '</span></div>' +
        (S.items.length ? '<div class="list" style="margin-top:14px">' + rows + '</div>' +
          '<button class="btn btn-primary btn-block btn-lg" style="margin-top:16px" data-act="saveRates">' + esc(t('saveRates')) + '</button>'
          : '<div class="empty"><b>' + esc(t('noItems')) + '</b>' + esc(t('addItemsFirst')) + '</div>') +
        '</div>';
    }
  };

  ACT.saveRates = function () {
    var key = dayKey();
    var board = {};
    document.querySelectorAll('[data-rate]').forEach(function (inp) {
      var v = inp.value;
      if (v !== '' && !isNaN(Number(v))) board[inp.getAttribute('data-rate')] = round2(v);
    });
    S.rates[key] = board;
    save(true);
    toast(t('rateSaved'));
    render();
  };

  /* ======================================================================
     Screen: bill (billing counter)
     ====================================================================== */
  function typeMeta() { return TYPES[S.settings.btype || 'kirana'] || TYPES.kirana; }

  function todayRate(item) {
    var board = S.rates[dayKey()] || {};
    if (board[item.id] != null) return n(board[item.id]);
    var keys = Object.keys(S.rates).filter(function (k) { return k <= dayKey(); }).sort();
    for (var i = keys.length - 1; i >= 0; i--) {
      if (S.rates[keys[i]][item.id] != null) return n(S.rates[keys[i]][item.id]);
    }
    return n(item.price);
  }

  function linePrice(item) {
    return typeMeta().rateBoard ? todayRate(item) : n(item.price);
  }

  var billDisc = 0;
  var billGst = true;

  function gstOn() {
    return (S.settings.gstMode === 'regular') && String((S.settings.shop || {}).gstin || '').trim() !== '' && billGst;
  }

  // rates are tax-inclusive: tax is carved out of the amount, not added on top
  function gstRows() {
    var t = cartTotals();
    var factor = t.sub > 0 ? round2((t.sub - t.disc) / t.sub) : 0;
    var byRate = {};
    cart.forEach(function (l) {
      var amount = round2(n(l.price) * n(l.qty) * factor);
      var rate = n(l.gst) || 0;
      if (!byRate[rate]) byRate[rate] = { rate: rate, gross: 0 };
      byRate[rate].gross = round2(byRate[rate].gross + amount);
    });
    var rows = Object.keys(byRate).map(function (k) {
      var r = byRate[k];
      var taxable = round2(r.gross / (1 + r.rate / 100));
      var tax = round2(r.gross - taxable);
      var c = round2(tax / 2);
      return { rate: r.rate, gross: r.gross, taxable: taxable, cgst: c, sgst: round2(tax - c), tax: tax };
    }).filter(function (r) { return r.gross > 0; }).sort(function (a, b) { return a.rate - b.rate; });
    var taxable = round2(rows.reduce(function (a, r) { return a + r.taxable; }, 0));
    var cgst = round2(rows.reduce(function (a, r) { return a + r.cgst; }, 0));
    var sgst = round2(rows.reduce(function (a, r) { return a + r.sgst; }, 0));
    return { rows: rows, taxable: taxable, cgst: cgst, sgst: sgst, total: t.total };
  }

  function cartTotals() {
    var sub = 0;
    cart.forEach(function (l) { sub += round2(n(l.price) * n(l.qty)); });
    sub = round2(sub);
    var disc = Math.min(round2(billDisc), sub);
    var after = round2(sub - disc);
    var total = Math.round(after);
    return { sub: sub, disc: disc, round: round2(total - after), total: total };
  }

  function findLine(itemId) {
    for (var i = 0; i < cart.length; i++) if (cart[i].itemId === itemId) return cart[i];
    return null;
  }

  function itemExtra(item) {
    return [item.size, item.color, item.serial ? 'Sr ' + item.serial : '', item.batch ? 'B ' + item.batch : '', item.expiry ? 'Exp ' + item.expiry : '']
      .filter(Boolean).join(' · ');
  }

  function addToCart(item, qty, priceOverride) {
    var line = findLine(item.id);
    var price = priceOverride != null ? round2(priceOverride) : linePrice(item);
    if (line) {
      line.qty = round2(n(line.qty) + n(qty));
      if (priceOverride != null) line.price = price;
    } else {
      cart.push({
        itemId: item.id, name: item.name, unit: item.unit || typeMeta().unit,
        price: price, qty: round2(qty), extra: itemExtra(item),
        gst: item.gst != null ? n(item.gst) : typeGst(S.settings.btype || 'kirana'),
        hsn: item.hsn || ''
      });
    }
    save();
  }

  SCREENS.bill = {
    render: function () {
      var type = S.settings.btype || 'kirana';
      var meta = typeMeta();
      var totals = cartTotals();
      var isRest = type === 'restaurant';
      var isVeg = !!meta.rateBoard;
      var board = S.rates[dayKey()] || {};
      var missingRates = isVeg ? S.items.filter(function (it) { return board[it.id] == null; }).length : 0;

      var billNoText = (S.settings.counterPrefix || 'C1') + '-' + (S.counters.bill + 1);
      var head = '<div class="row between"><div><h1 class="page-title">' + esc(t('newBill')) + '</h1>' +
        '<p class="page-sub">' + esc(meta[lang()]) + ' · ' + esc(S.settings.counterName || '') + ' · ' + esc(dayLabel(dayKey())) + '</p></div>' +
        '<span class="badge brand">' + esc(billNoText) + '</span></div>' +
        (S.settings.gstMode === 'regular'
          ? '<div class="chiprow" style="margin-top:10px">' +
            '<button class="chip" data-act="toggleGst" aria-pressed="' + (gstOn() ? 'true' : 'false') + '">' + esc(t('gstBill')) + '</button>' +
            (String((S.settings.shop || {}).gstin || '').trim() ? '' : '<span class="small muted" style="align-self:center">' + esc(t('gstMissing')) + '</span>') +
            '</div>'
          : '');

      var restCtx = isRest
        ? '<div class="chiprow" style="margin-top:12px">' +
          '<button class="chip" data-act="setKind" data-kind="dine" aria-pressed="' + (billCtx.kind === 'dine') + '">' + esc(t('table')) + '</button>' +
          '<button class="chip" data-act="setKind" data-kind="parcel" aria-pressed="' + (billCtx.kind === 'parcel') + '">' + esc(t('parcel')) + '</button>' +
          (billCtx.kind === 'dine'
            ? '<button class="chip" data-act="pickTable" aria-pressed="' + (billCtx.table ? 'true' : 'false') + '">' +
              esc(billCtx.table ? t('table') + ' ' + billCtx.table : t('tableNo')) + '</button>'
            : '') +
          '</div>'
        : '';

      var vegCtx = isVeg
        ? '<button class="lrow" style="margin-top:12px;min-height:52px" data-act="go" data-to="rates">' +
          '<span class="avatar" style="background:var(--gold-soft);color:var(--gold-ink)">₹</span>' +
          '<span class="lmain"><b>' + esc(t('todaysRates')) + '</b><small>' +
          esc(missingRates ? missingRates + '/' + S.items.length + ' ' + t('rates') + ' — ' + t('setRates') : t('rateSaved')) + '</small></span>' +
          '<svg class="ic" style="color:var(--muted)"><use href="#i-edit"/></svg></button>'
        : '';

      var searchRow = '<div class="field" style="margin-top:12px"><div class="row" style="gap:8px">' +
        '<div class="input-wrap" style="flex:1"><svg class="ic"><use href="#i-search"/></svg>' +
        '<input class="input" id="billSearch" data-filter="billItems" placeholder="' + esc(t('search')) + '" autocomplete="off"></div>' +
        '<button class="icon-btn" style="width:46px;height:46px" data-act="scan" aria-label="' + esc(t('scan')) + '"><svg class="ic"><use href="#i-scan"/></svg></button>' +
        '</div></div>';

      var items = S.items.slice().sort(function (a, b) {
        return (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || String(a.name).localeCompare(String(b.name));
      });
      var grid = items.length
        ? '<div class="itemgrid">' + items.map(function (it) {
            var line = findLine(it.id);
            var price = linePrice(it);
            return '<button class="itemcard' + (line ? ' in-cart' : '') + '" data-act="tapItem" data-id="' + esc(it.id) + '" data-name="' + esc(it.name) + '">' +
              (line ? '<span class="qbadge">' + esc(line.qty) + '</span>' : '') +
              '<b>' + esc(it.name) + '</b>' +
              '<span class="iprice num">' + esc(money(price)) + '</span>' +
              '<span class="iunit">' + esc('/ ' + (it.unit || meta.unit)) + '</span>' +
              '</button>';
          }).join('') + '</div>'
        : '<div class="empty"><b>' + esc(t('noItems')) + '</b>' + esc(t('addItemsFirst')) +
          '<div style="margin-top:12px"><button class="btn btn-gold btn-sm" data-act="go" data-to="items">' + esc(t('add')) + '</button></div></div>';

      var cartHtml = cart.length
        ? '<div class="section-title">' + esc(t('bill')) + ' · ' + cart.length + '</div><div class="cart">' +
          cart.map(function (l, idx) {
            return '<div class="cline">' +
              '<div><div class="cname">' + esc(l.name) + '</div>' +
              '<div class="cmeta">' + esc(money(l.price) + ' × ' + l.qty + ' ' + (l.unit || '')) +
              (l.extra ? '<br>' + esc(l.extra) : '') + '</div></div>' +
              '<div class="camount num">' + esc(money(round2(l.price * l.qty))) + '</div>' +
              '<div class="cctl">' +
              '<span class="stepper">' +
              '<button data-act="qtyMinus" data-idx="' + idx + '" aria-label="minus"><svg class="ic"><use href="#i-minus"/></svg></button>' +
              '<span class="qv num">' + esc(l.qty) + '</span>' +
              '<button data-act="qtyPlus" data-idx="' + idx + '" aria-label="plus"><svg class="ic"><use href="#i-plus"/></svg></button>' +
              '</span>' +
              (DECIMAL_UNITS[l.unit] || type === 'veg'
                ? '<button class="btn btn-sm btn-ghost" data-act="editWeight" data-idx="' + idx + '">' + esc(DECIMAL_UNITS[l.unit] ? t('weight') : t('qtyEdit')) + '</button>'
                : '') +
              '<button class="cdel" data-act="lineDel" data-idx="' + idx + '" aria-label="' + esc(t('delete')) + '"><svg class="ic"><use href="#i-trash"/></svg></button>' +
              '</div></div>';
          }).join('') + '</div>'
        : '<div class="empty"><b>' + esc(t('cartEmpty')) + '</b>' + esc(t('cartHint')) + '</div>';

      var discRow = cart.length
        ? '<div class="discrow">' +
          '<div class="dl"><span>' + esc(t('grossTotal')) + '</span><b class="num">' + esc(money(totals.sub)) + '</b></div>' +
          (totals.disc > 0
            ? '<div class="dl disc"><span>' + esc(t('discount')) + '</span><b class="num">−' + esc(money(totals.disc)) + '</b></div>'
            : '') +
          '<button class="btn btn-sm btn-ghost" data-act="openDiscount">' + esc(t('discount')) + '</button>' +
          '</div>'
        : '';

      var flow = '<div class="flowbar">' +
        '<span class="fstep' + (cart.length ? ' done' : ' on') + '">1 · ' + esc(t('items')) + '</span>' +
        '<span class="farrow">›</span>' +
        '<span class="fstep' + (cart.length ? ' on' : '') + '">2 · ' + esc(t('payment')) + '</span>' +
        '<span class="farrow">›</span>' +
        '<span class="fstep">3 · ' + esc(t('bill')) + '</span>' +
        '</div>';

      var bar = '<div class="totalbar">' +
        '<div class="tl"><span>' + esc(t('total')) + '</span>' +
        '<div class="tamount num"><span class="cur">₹</span>' + esc(num(totals.total)) + '</div></div>' +
        (isRest ? '<button class="btn btn-sm" data-act="kitchenSlip" ' + (cart.length ? '' : 'disabled') + '>' + esc(t('kitchen')) + '</button>' : '') +
        '<button class="btn btn-gold btn-lg" data-act="charge"' + (cart.length ? '' : ' disabled') + '>' + esc(t('charge')) + '</button>' +
        '</div>';

      return '<div class="view-inner has-totalbar">' + head + flow + restCtx + vegCtx + searchRow + grid +
        cartHtml + discRow + bar + '</div>';
    }
  };

  ACT.openDiscount = function () {
    openSheet(
      '<h3>' + esc(t('discount')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('grossTotal') + ' ' + money(cartTotals().sub)) + '</p>' +
      '<div class="field"><span>₹</span>' +
      '<input class="input input-lg" id="discIn" type="number" inputmode="decimal" step="1" value="' + esc(billDisc || '') + '" placeholder="0"></div>' +
      '<div class="chiprow">' +
      [5, 10, 20, 50].map(function (v) { return '<button class="chip" data-act="discQuick" data-v="' + v + '">₹' + v + '</button>'; }).join('') +
      '</div>' +
      '<div class="btn-row" style="margin-top:16px">' +
      '<button class="btn" data-act="discClear">' + esc(t('discClear')) + '</button>' +
      '<button class="btn btn-primary" data-act="saveDiscount">' + esc(t('discApply')) + '</button>' +
      '</div>',
      { focus: '#discIn' }
    );
  };
  ACT.discQuick = function (btn) {
    var inp = document.getElementById('discIn');
    if (inp) inp.value = btn.getAttribute('data-v');
  };
  ACT.discClear = function () { billDisc = 0; closeSheet(); render(); };
  ACT.saveDiscount = function () {
    var v = round2(($('#discIn') || {}).value || 0);
    billDisc = Math.max(0, Math.min(v, cartTotals().sub));
    closeSheet();
    render();
  };

  ACT.toggleGst = function () { billGst = !billGst; render(); };

  ACT.setKind = function (btn) {
    billCtx.kind = btn.getAttribute('data-kind');
    if (billCtx.kind === 'parcel') billCtx.table = '';
    render();
  };

  ACT.pickTable = function () {
    var tables = [];
    for (var i = 1; i <= 12; i++) tables.push(String(i));
    openSheet(
      '<h3>' + esc(t('tableNo')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('table')) + '</p>' +
      '<div class="tablegrid" style="margin-top:14px">' +
      tables.map(function (n0) {
        return '<button class="tablebtn" data-act="setTable" data-table="' + n0 + '" aria-pressed="' + (billCtx.table === n0) + '">' + esc(n0) + '</button>';
      }).join('') +
      '</div>' +
      '<button class="btn btn-block" style="margin-top:14px" data-act="closeSheet">' + esc(t('cancel')) + '</button>'
    );
  };

  ACT.setTable = function (btn) {
    billCtx.table = btn.getAttribute('data-table');
    billCtx.kind = 'dine';
    closeSheet();
    render();
  };

  ACT.tapItem = function (btn) {
    var id = btn.getAttribute('data-id');
    var item = S.items.filter(function (x) { return x.id === id; })[0];
    if (!item) return;
    if (typeMeta().rateBoard || DECIMAL_UNITS[item.unit || '']) {
      var board = S.rates[dayKey()] || {};
      if (typeMeta().rateBoard && board[item.id] == null) { openRatePrompt(item); return; }
      openWeightSheet(item, null);
      return;
    }
    addToCart(item, 1);
    render();
  };

  ACT.qtyPlus = function (btn) {
    var idx = Number(btn.getAttribute('data-idx'));
    if (!cart[idx]) return;
    cart[idx].qty = round2(n(cart[idx].qty) + 1);
    save();
    render();
  };

  ACT.qtyMinus = function (btn) {
    var idx = Number(btn.getAttribute('data-idx'));
    if (!cart[idx]) return;
    cart[idx].qty = round2(n(cart[idx].qty) - 1);
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    save();
    render();
  };

  ACT.lineDel = function (btn) {
    var idx = Number(btn.getAttribute('data-idx'));
    cart.splice(idx, 1);
    save();
    render();
  };

  ACT.clearCart = function () {
    cart = [];
    render();
  };

  /* ------------------------------------------------------ quick rate */
  function openRatePrompt(item) {
    openSheet(
      '<h3>' + esc(item.name) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('setRates') + ' · ' + t('perKg')) + '</p>' +
      '<div class="field"><span>' + esc(t('rate') + ' / ' + (item.unit || 'kg')) + '</span>' +
      '<div class="input-wrap"><span style="position:absolute;left:14px;color:var(--muted);font-weight:600">₹</span>' +
      '<input class="input input-lg num" id="quickRate" type="number" inputmode="decimal" step="1" style="padding-left:30px" placeholder="0"></div></div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="saveQuickRate" data-id="' + esc(item.id) + '">' + esc(t('next')) + '</button>' +
      '</div>', { focus: '#quickRate' }
    );
  }

  ACT.saveQuickRate = function (btn) {
    var id = btn.getAttribute('data-id');
    var val = round2((($('#quickRate') || {}).value || 0));
    var item = S.items.filter(function (x) { return x.id === id; })[0];
    if (!item) return;
    if (!val) { toast(t('rate')); return; }
    var key = dayKey();
    S.rates[key] = S.rates[key] || {};
    S.rates[key][id] = val;
    save(true);
    closeSheet();
    openWeightSheet(item, null);
  };

  /* ---------------------------------------------------- weight keypad */
  var weightBuf = '';

  function quickWeights(unit) {
    var u = String(unit || '').toLowerCase();
    if (u === 'l' || u === 'ml') return ['0.5', '1', '1.5', '2', '5'];
    if (u === 'sqft' || u === 'ft') return ['10', '20', '50', '100', '200'];
    if (u === 'metre' || u === 'm') return ['0.5', '1', '1.5', '2', '5'];
    if (u === 'g') return ['100', '250', '500', '1000'];
    return ['0.25', '0.5', '1', '2', '5'];
  }

  function openWeightSheet(item, idx) {
    var line = idx != null ? cart[idx] : null;
    weightBuf = line ? String(line.qty) : '';
    var price = line ? n(line.price) : linePrice(item);
    var unitLabel = (item.unit || 'kg');
    openSheet(
      '<h3>' + esc(item.name) + '</h3>' +
      '<p class="sheet-sub">' + esc(money(price) + ' / ' + unitLabel) + '</p>' +
      '<div class="weight-display" style="margin-top:14px">' +
      '<b class="num" id="wDisp">' + esc(weightBuf || '0') + '</b> <span>' + esc(unitLabel) + '</span>' +
      '<div class="muted small" id="wAmt" style="margin-top:4px">' + esc(money(0)) + '</div>' +
      '</div>' +
      '<div class="chiprow" style="margin-top:10px">' +
      quickWeights(item.unit || 'kg').map(function (v) {
        return '<button class="chip" data-act="wQuick" data-v="' + v + '">' + esc(v) + '</button>';
      }).join('') +
      '</div>' +
      '<div class="keypad">' +
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(function (k) {
        return '<button data-act="wKey" data-k="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('') +
      '</div>' +
      '<div class="btn-row" style="margin-top:12px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="wSave" data-id="' + esc(item.id) + '" data-idx="' + (idx == null ? '' : idx) + '">' +
      esc(idx != null ? t('save') : t('add')) + '</button>' +
      '</div>',
      { after: function () { updateWeightSheet(price); } }
    );
  }

  function updateWeightSheet(price) {
    var disp = $('#wDisp'), amt = $('#wAmt');
    if (disp) disp.textContent = weightBuf || '0';
    if (amt) amt.textContent = money(round2(n(weightBuf) * n(price)));
  }

  function currentWeightPrice() {
    var id = $('#sheet').querySelector('[data-act="wSave"]');
    var itemId = id ? id.getAttribute('data-id') : '';
    var item = S.items.filter(function (x) { return x.id === itemId; })[0];
    return item ? linePrice(item) : 0;
  }

  ACT.wKey = function (btn) {
    var k = btn.getAttribute('data-k');
    if (k === '⌫') weightBuf = weightBuf.slice(0, -1);
    else if (k === '.') { if (weightBuf.indexOf('.') < 0) weightBuf = (weightBuf || '0') + '.'; }
    else weightBuf = (weightBuf + k).replace(/^0+(?=\d)/, '');
    if (weightBuf.length > 7) weightBuf = weightBuf.slice(0, 7);
    updateWeightSheet(currentWeightPrice());
  };

  ACT.wQuick = function (btn) {
    weightBuf = btn.getAttribute('data-v');
    updateWeightSheet(currentWeightPrice());
  };

  ACT.wSave = function (btn) {
    var itemId = btn.getAttribute('data-id');
    var idxRaw = btn.getAttribute('data-idx');
    var qty = round2(weightBuf);
    if (!qty || qty <= 0) { toast(t('weight')); return; }
    var item = S.items.filter(function (x) { return x.id === itemId; })[0];
    if (!item) return;
    if (idxRaw !== '' && idxRaw != null) {
      var idx = Number(idxRaw);
      if (cart[idx]) cart[idx].qty = qty;
    } else {
      addToCart(item, qty);
    }
    save();
    closeSheet();
    render();
  };

  ACT.editWeight = function (btn) {
    var idx = Number(btn.getAttribute('data-idx'));
    var line = cart[idx];
    if (!line) return;
    var item = S.items.filter(function (x) { return x.id === line.itemId; })[0] ||
      { id: line.itemId, name: line.name, unit: line.unit, price: line.price };
    openWeightSheet(item, idx);
  };

  /* ======================================================================
     Payment, UPI QR, saving the bill
     ====================================================================== */
  function upiUri(amount, note) {
    var s = S.settings.shop || {};
    if (!s.upi) return '';
    var q = 'pa=' + encodeURIComponent(s.upi) +
      '&pn=' + encodeURIComponent(s.name || 'Shop') +
      '&am=' + (Math.round(n(amount) * 100) / 100).toFixed(2) +
      '&cu=INR';
    if (note) q += '&tn=' + encodeURIComponent(note);
    return 'upi://pay?' + q;
  }

  function qrSvg(text, size) {
    try {
      if (typeof qrcode !== 'function') return '';
      var qr = qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      var svg = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
      return svg.replace('<svg', '<svg style="width:100%;max-width:' + (size || 230) + 'px;height:auto"');
    } catch (e) {
      console.error('qr failed', e);
      return '';
    }
  }

  var payDraft = { mode: '', cash: 0, upi: 0, credit: 0, customerId: '', customerName: '', customerPhone: '' };

  ACT.charge = function () {
    if (!cart.length) { toast(t('cartEmpty')); return; }
    payDraft = { mode: '', cash: 0, upi: 0, credit: 0, customerId: '', customerName: '', customerPhone: '' };
    openPaySheet('choose');
  };

  function openPaySheet(step) {
    var totals = cartTotals();
    var total = totals.total;
    var body = '';

    if (step === 'choose') {
      body = '<div class="pay-grid">' +
        '<button class="paybtn cash" data-act="payMode" data-mode="cash"><svg class="ic"><use href="#i-cash"/></svg>' + esc(t('cash')) + '</button>' +
        '<button class="paybtn upi" data-act="payMode" data-mode="upi"><svg class="ic"><use href="#i-qr"/></svg>' + esc(t('upi')) + '</button>' +
        '<button class="paybtn split" data-act="payMode" data-mode="split"><svg class="ic"><use href="#i-card"/></svg>' + esc(t('split')) + '</button>' +
        '<button class="paybtn credit" data-act="payMode" data-mode="credit"><svg class="ic"><use href="#i-users"/></svg>' + esc(t('onCredit')) + '</button>' +
        '</div>';
    }

    if (step === 'cash') {
      body = '<div class="field"><span>' + esc(t('cash')) + ' — ' + esc(t('received')) + '</span>' +
        '<input class="input input-lg num" id="cashIn" type="number" inputmode="decimal" step="1" value="' + (total || '') + '" placeholder="0"></div>' +
        '<div class="chiprow" style="margin-top:10px">' +
        [total, 100, 200, 500, 1000, 2000].filter(function (v, i, a) { return v && a.indexOf(v) === i; }).map(function (v) {
          return '<button class="chip" data-act="cashQuick" data-v="' + v + '">' + esc('₹' + v) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="card flat" style="margin-top:12px"><div class="row between"><span>' + esc(t('change')) + '</span>' +
        '<b class="num" id="cashChange">' + esc(money(0)) + '</b></div></div>' +
        '<div class="btn-row" style="margin-top:14px">' +
        '<button class="btn" data-act="payBack">' + esc(t('back')) + '</button>' +
        '<button class="btn btn-primary" data-act="saveBill" data-mode="cash">' + esc(t('save')) + '</button>' +
        '</div>';
    }

    if (step === 'upi') {
      var uri = upiUri(total, 'Bill ' + (S.counters.bill + 1));
      body = (uri
        ? '<div class="qrbox">' + qrSvg(uri, 230) + '</div>' +
          '<p class="upi-id">' + esc(S.settings.shop.upi) + ' · ' + esc(money(total)) + '</p>'
        : '<div class="card flat"><p class="small">' + esc(t('upiMissing')) + '</p>' +
          '<button class="btn btn-sm btn-primary" style="margin-top:10px" data-act="goSettings">' + esc(t('setUpi')) + '</button></div>') +
        '<div class="btn-row" style="margin-top:16px">' +
        '<button class="btn" data-act="payBack">' + esc(t('back')) + '</button>' +
        '<button class="btn btn-primary" data-act="saveBill" data-mode="upi">' + esc(t('markPaid')) + '</button>' +
        '</div>';
    }

    if (step === 'split') {
      body = '<div class="field"><span>' + esc(t('cashPart')) + '</span>' +
        '<input class="input input-lg num" id="splitCash" type="number" inputmode="decimal" value="0" placeholder="0"></div>' +
        '<div class="field"><span>' + esc(t('upiPart')) + '</span>' +
        '<input class="input input-lg num" id="splitUpi" type="number" inputmode="decimal" value="' + total + '" placeholder="0"></div>' +
        '<p class="input-hint" id="splitHint">' + esc(money(total)) + '</p>' +
        '<div class="btn-row" style="margin-top:14px">' +
        '<button class="btn" data-act="payBack">' + esc(t('back')) + '</button>' +
        '<button class="btn btn-primary" data-act="saveBill" data-mode="split">' + esc(t('save')) + '</button>' +
        '</div>';
    }

    if (step === 'credit') {
      var custs = S.customers.slice().sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
      var bal = outstanding().byCustomer;
      body = (custs.length
        ? '<div class="list" style="max-height:36vh;overflow:auto">' + custs.map(function (c) {
            return '<button class="lrow" data-act="pickCustomer" data-id="' + esc(c.id) + '">' +
              '<span class="avatar">' + esc((c.name || '?').slice(0, 1).toUpperCase()) + '</span>' +
              '<span class="lmain"><b>' + esc(c.name) + '</b><small>' + esc(c.phone || '') + '</small></span>' +
              '<span class="lend num">' + esc(money(bal[c.id] || 0)) + '</span></button>';
          }).join('') + '</div>'
        : '') +
        '<div class="section-title">' + esc(t('newCustomer')) + '</div>' +
        '<div class="inline-2">' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('customerName')) + '</span>' +
        '<input class="input" id="newCustName" placeholder="' + esc(t('name')) + '"></div>' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('customerPhone')) + '</span>' +
        '<input class="input" id="newCustPhone" type="tel" inputmode="numeric" placeholder="98765 43210"></div>' +
        '</div>' +
        '<div class="btn-row" style="margin-top:14px">' +
        '<button class="btn" data-act="payBack">' + esc(t('back')) + '</button>' +
        '<button class="btn btn-primary" data-act="saveBill" data-mode="credit" data-new="1">' + esc(t('save')) + '</button>' +
        '</div>';
    }

    openSheet(
      '<h3>' + esc(t('payTitle')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('billTotal')) + ' · ' + esc(money(total)) + '</p>' +
      '<div class="hero-amount num" style="color:var(--text);margin:6px 0 4px">' + esc(num(total)) + '</div>' +
      body,
      { after: function (sheet) {
          var cash = sheet.querySelector('#cashIn');
          if (cash) cash.addEventListener('input', function () { updateCashChange(total); });
          var sc = sheet.querySelector('#splitCash');
          var su = sheet.querySelector('#splitUpi');
          if (sc && su) {
            sc.addEventListener('input', function () {
              var c = round2(sc.value || 0);
              su.value = round2(Math.max(0, total - c));
            });
            su.addEventListener('input', function () {
              var u = round2(su.value || 0);
              sc.value = round2(Math.max(0, total - u));
            });
          }
        } }
    );
    if (step === 'cash') updateCashChange(total);
  }

  function updateCashChange(total) {
    var inp = $('#cashIn');
    var box = $('#cashChange');
    if (!inp || !box) return;
    var got = round2(inp.value || 0);
    box.textContent = money(Math.max(0, round2(got - total)));
  }

  ACT.payMode = function (btn) { openPaySheet(btn.getAttribute('data-mode')); };
  ACT.payBack = function () { openPaySheet('choose'); };

  ACT.cashQuick = function (btn) {
    var inp = $('#cashIn');
    if (!inp) return;
    inp.value = btn.getAttribute('data-v');
    updateCashChange(cartTotals().total);
  };

  ACT.goSettings = function () { closeSheet(); go('settings'); };

  ACT.pickCustomer = function (btn) {
    var c = S.customers.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
    if (!c) return;
    payDraft.customerId = c.id;
    payDraft.customerName = c.name;
    payDraft.customerPhone = c.phone || '';
    finalizeBill('credit');
  };

  ACT.saveBill = function (btn) {
    finalizeBill(btn.getAttribute('data-mode'), btn.getAttribute('data-new') === '1');
  };

  function finalizeBill(mode, isNewCustomer) {
    var totals = cartTotals();
    var total = totals.total;
    var pay = { mode: mode, cash: 0, upi: 0, credit: 0 };
    var customerId = payDraft.customerId;
    var customerName = payDraft.customerName;
    var customerPhone = payDraft.customerPhone;

    if (mode === 'cash') {
      var got = round2(($('#cashIn') || {}).value || total);
      pay.cash = got >= total ? total : got;
      if (got < total) { pay.mode = 'cash'; }
    } else if (mode === 'upi') {
      pay.upi = total;
    } else if (mode === 'split') {
      var c = round2(($('#splitCash') || {}).value || 0);
      var u = round2(($('#splitUpi') || {}).value || Math.max(0, total - c));
      pay.cash = Math.min(c, total);
      pay.upi = Math.max(0, round2(total - pay.cash));
      if (pay.upi === 0) pay.mode = 'cash';
    } else if (mode === 'credit') {
      if (isNewCustomer) {
        var nm = (($('#newCustName') || {}).value || '').trim();
        var ph = (($('#newCustPhone') || {}).value || '').trim();
        if (!nm) { toast(t('customerName') + ' — ' + t('required')); return; }
        var cust = { id: uid('cu'), name: nm, phone: ph, created: Date.now() };
        S.customers.push(cust);
        customerId = cust.id;
        customerName = cust.name;
        customerPhone = cust.phone;
      }
      if (!customerId) { toast(t('selectCustomer')); return; }
      pay.credit = total;
    }

    S.counters.bill = n(S.counters.bill) + 1;
    var bill = {
      id: uid('bl'),
      no: S.counters.bill,
      ts: Date.now(),
      items: cart.map(function (l) {
        return { itemId: l.itemId, name: l.name, qty: n(l.qty), unit: l.unit, price: n(l.price), amount: round2(n(l.price) * n(l.qty)), extra: l.extra || '' };
      }),
      subtotal: totals.sub,
      discount: totals.disc,
      roundOff: totals.round,
      noText: (S.settings.counterPrefix || 'C1') + '-' + S.counters.bill,
      counter: S.settings.counterName || '',
      gst: (function () {
        var g = gstRows();
        return {
          on: gstOn(), mode: S.settings.gstMode, gstin: (S.settings.shop || {}).gstin || '',
          rows: g.rows, taxable: g.taxable, cgst: g.cgst, sgst: g.sgst
        };
      })(),
      total: total,
      pay: pay,
      mode: pay.mode,
      customerId: customerId || '',
      customerName: customerName || '',
      customerPhone: customerPhone || '',
      table: billCtx.kind === 'dine' ? billCtx.table : '',
      kind: billCtx.kind,
      note: ''
    };
    S.bills.push(bill);

    // stock: only items that carry a stock number are tracked
    bill.items.forEach(function (l) {
      var it = S.items.filter(function (x) { return x.id === l.itemId; })[0];
      if (!it || it.stock == null) return;
      it.stock = Math.max(0, round2(n(it.stock) - n(l.qty)));
    });

    if (pay.credit > 0 && customerId) {
      S.ledger.push({
        id: uid('lg'), ts: Date.now(), customerId: customerId,
        type: 'credit', amount: pay.credit, billId: bill.id, note: 'Bill #' + bill.no
      });
    }

    save(true);
    cart = [];
    billDisc = 0;
    billCtx = { table: '', kind: 'dine', note: '' };
    closeSheet();
    toast(t('billSaved') + ' · ' + money(total));
    go('receipt/' + bill.id);
  }

  /* ======================================================================
     Screen: receipt + print + share
     ====================================================================== */
  function getBill(id) {
    return S.bills.filter(function (b) { return b.id === id; })[0] || null;
  }

  function receiptHtml(bill, opts) {
    opts = opts || {};
    var shop = S.settings.shop || {};
    var rows = (bill.items || []).map(function (l) {
      return '<tr><td>' + esc(l.name) +
        (l.extra ? '<br><span class="rextra">' + esc(l.extra) + '</span>' : '') +
        '<br><span class="rsub">' + esc(l.qty + ' ' + (l.unit || '') + ' × ' + money(l.price)) + '</span></td>' +
        '<td class="r num">' + esc(money(l.amount)) + '</td></tr>';
    }).join('');
    var payLine = '';
    var p = bill.pay || {};
    if (p.mode === 'split') payLine = t('cash') + ' ' + money(p.cash) + ' + ' + t('upi') + ' ' + money(p.upi);
    else if (p.mode === 'credit') payLine = t('onCredit') + (bill.customerName ? ' · ' + bill.customerName : '');
    else payLine = t(p.mode || 'cash');
    var upiTotal = n(p.upi);
    var qr = upiTotal > 0 ? qrSvg(upiUri(upiTotal, 'Bill ' + bill.no), 150) : '';

    var g = bill.gst || {};
    var isGst = !!g.on && !!String(g.gstin || '').trim();
    var isComp = bill.gst && bill.gst.mode === 'composition';
    var title = isGst ? t('taxInvoice') : (isComp ? t('billOfSupply') : '');
    var gstBlock = isGst
      ? '<table class="gtab"><thead><tr><th>' + esc(t('gstRate')) + '</th><th class="r">' + esc(t('taxable')) + '</th><th class="r">' + esc(t('cgst')) + '</th><th class="r">' + esc(t('sgst')) + '</th></tr></thead><tbody>' +
        (g.rows || []).map(function (r) {
          return '<tr><td>' + r.rate + '%</td><td class="r num">' + esc(money(r.taxable)) + '</td>' +
            '<td class="r num">' + esc(money(r.cgst)) + '</td><td class="r num">' + esc(money(r.sgst)) + '</td></tr>';
        }).join('') +
        '<tr><td><b>' + esc(t('total')) + '</b></td><td class="r num"><b>' + esc(money(g.taxable)) + '</b></td>' +
        '<td class="r num"><b>' + esc(money(g.cgst)) + '</b></td><td class="r num"><b>' + esc(money(g.sgst)) + '</b></td></tr>' +
        '</tbody></table>' +
        '<div class="rmeta" style="border-bottom:0"><span>' + esc(t('ratesInclusive')) + '</span><span></span></div>'
      : '';

    return '<div class="receipt">' +
      (isComp ? '<div class="gstnote">' + esc(t('compositionLine')) + '</div>' : '') +
      (title ? '<div class="rtitle">' + esc(title) + '</div>' : '') +
      '<div class="rhead"><b>' + esc(shop.name || '') + '</b>' +
      '<small>' + esc([shop.address, shop.phone].filter(Boolean).join(' · ')) + '</small>' +
      (shop.upi ? '<small>' + esc(shop.upi) + '</small>' : '') +
      (isGst || isComp ? '<small>' + esc(t('gstin') + ': ' + (g.gstin || shop.gstin || '')) + '</small>' : '') +
      '</div>' +
      '<div class="rmeta"><span>' + esc(t('billNo') + ' ' + (bill.noText || ('#' + bill.no))) + '</span>' +
      '<span>' + esc(timeLabel(bill.ts)) + ' · ' + esc(dayLabel(dayKey(bill.ts))) + '</span></div>' +
      (bill.table ? '<div class="rmeta"><span>' + esc(t('tableNo') + ' ' + bill.table) + '</span><span>' + esc(t('table')) + '</span></div>' : '') +
      (bill.kind === 'parcel' ? '<div class="rmeta"><span>' + esc(t('parcel')) + '</span><span></span></div>' : '') +
      '<table><thead><tr><th>' + esc(t('items')) + '</th><th class="r">' + esc(t('amount')) + '</th></tr></thead>' +
      '<tbody>' + rows + '</tbody></table>' +
      gstBlock +
      (n(bill.discount) ? '<div class="rmeta" style="border-bottom:0"><span>' + esc(t('grossTotal')) + '</span><span>' + esc(money(bill.subtotal)) + '</span></div>' +
        '<div class="rmeta" style="border-bottom:0"><span>' + esc(t('discount')) + '</span><span>−' + esc(money(bill.discount)) + '</span></div>' : '') +
      (n(bill.roundOff) ? '<div class="rmeta"><span>' + esc(t('roundOff')) + '</span><span>' + esc(money(bill.roundOff)) + '</span></div>' : '') +
      '<div class="rtot"><span>' + esc(t('total')) + '</span><b class="num">' + esc(money(bill.total)) + '</b></div>' +
      '<div class="rmeta" style="border-bottom:0"><span>' + esc(t('payMode')) + '</span><span>' + esc(payLine) + '</span></div>' +
      (qr ? '<div class="qrbox" style="margin-top:10px">' + qr + '</div><p class="upi-id">' + esc(shop.upi) + '</p>' : '') +
      '<div class="rfoot">' + esc(t('thanks')) + (opts.footer ? '<br>' + esc(opts.footer) : '') + '</div>' +
      '</div>';
  }

  SCREENS.receipt = {
    render: function (id) {
      if (id === 'last') {
        var latest = S.bills.slice().sort(function (a, b) { return b.ts - a.ts; })[0];
        id = latest ? latest.id : '';
      }
      var bill = getBill(id);
      if (!bill) {
        return '<div class="empty"><b>' + esc(t('noData')) + '</b>' +
          '<div style="margin-top:12px"><button class="btn btn-primary btn-sm" data-act="go" data-to="home">' + esc(t('home')) + '</button></div></div>';
      }
      var credit = bill.pay && n(bill.pay.credit) > 0;
      return '<div class="view-inner">' +
        '<div class="row between" style="margin-bottom:10px">' +
        '<div><h1 class="page-title">' + esc(t('bill') + ' #' + bill.no) + '</h1>' +
        '<p class="page-sub">' + esc(dayLabel(dayKey(bill.ts)) + ' · ' + timeLabel(bill.ts)) + '</p></div>' +
        '<span class="badge ' + (credit ? 'danger' : 'ok') + '">' + esc(credit ? t('onCredit') : t('paid')) + '</span></div>' +
        receiptHtml(bill) +
        '<div class="btn-row" style="margin-top:14px">' +
        '<button class="btn" data-act="printBill" data-id="' + esc(bill.id) + '"><svg class="ic"><use href="#i-print"/></svg>' + esc(t('print')) + '</button>' +
        '<button class="btn btn-primary" data-act="shareBill" data-id="' + esc(bill.id) + '"><svg class="ic"><use href="#i-whatsapp"/></svg>' + esc(t('share')) + '</button>' +
        '</div>' +
        (credit && bill.customerId
          ? '<button class="btn btn-gold btn-block" style="margin-top:10px" data-act="remind" data-id="' + esc(bill.customerId) + '">' + esc(t('reminder')) + '</button>'
          : '') +
        '<button class="btn btn-primary btn-block btn-lg" style="margin-top:10px" data-act="newBill">' + esc(t('newBillShort')) + '</button>' +
        '</div>';
    }
  };

  ACT.openBill = function (btn) { go('receipt/' + btn.getAttribute('data-id')); };

  function printHtml(html) {
    var area = document.getElementById('printArea');
    if (!area) {
      area = document.createElement('div');
      area.id = 'printArea';
      document.body.appendChild(area);
    }
    area.innerHTML = html;
    document.body.classList.add('printing');
    var done = function () {
      document.body.classList.remove('printing');
      area.innerHTML = '';
    };
    window.addEventListener('afterprint', done, { once: true });
    setTimeout(function () {
      window.print();
      setTimeout(done, 800);
    }, 60);
  }

  ACT.printBill = function (btn) {
    var bill = getBill(btn.getAttribute('data-id'));
    if (!bill) return;
    printHtml(receiptHtml(bill));
  };

  function billText(bill) {
    var shop = S.settings.shop || {};
    var lines = [];
    if (shop.name) lines.push('*' + shop.name + '*');
    if (shop.phone) lines.push(shop.phone);
    lines.push(t('billNo') + ' #' + bill.no + ' · ' + dayLabel(dayKey(bill.ts)) + ' ' + timeLabel(bill.ts));
    lines.push('');
    (bill.items || []).forEach(function (l, i) {
      lines.push((i + 1) + '. ' + l.name + ' — ' + l.qty + ' ' + (l.unit || '') + ' × ' + money(l.price) + ' = ' + money(l.amount));
    });
    lines.push('');
    if (n(bill.discount)) lines.push(t('discount') + ': −' + money(bill.discount));
    if (bill.gst && bill.gst.on) {
      (bill.gst.rows || []).forEach(function (r) {
        lines.push(r.rate + '% ' + t('taxable') + ' ' + money(r.taxable) + ' · ' + t('cgst') + ' ' + money(r.cgst) + ' · ' + t('sgst') + ' ' + money(r.sgst));
      });
      if (shop.gstin) lines.push(t('gstin') + ': ' + shop.gstin);
    }
    lines.push(t('total') + ': *' + money(bill.total) + '*');
    var p = bill.pay || {};
    if (p.mode === 'split') lines.push(t('cash') + ' ' + money(p.cash) + ' + ' + t('upi') + ' ' + money(p.upi));
    else lines.push(t(p.mode === 'credit' ? 'onCredit' : p.mode || 'cash'));
    if (shop.upi) lines.push(shop.upi);
    lines.push(t('thanks'));
    return lines.join('\n');
  }

  ACT.shareBill = function (btn) {
    var bill = getBill(btn.getAttribute('data-id'));
    if (!bill) return;
    var text = billText(bill);
    var phone = (bill.customerPhone || '').replace(/\D/g, '');
    if (navigator.share) {
      navigator.share({ text: text }).catch(function () {});
      return;
    }
    var url = 'https://wa.me/' + (phone.length >= 10 ? '91' + phone.slice(-10) : '') + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank');
  };

  ACT.kitchenSlip = function () {
    if (!cart.length) return;
    var items = cart.map(function (l, i) {
      return '<tr><td>' + (i + 1) + '. ' + esc(l.name) + '</td><td class="r num">' + esc(l.qty) + ' ' + esc(l.unit || '') + '</td></tr>';
    }).join('');
    var slip = '<div class="receipt"><div class="rhead"><b>' + esc(t('kitchen')) + '</b>' +
      '<small>' + esc((S.settings.shop.name || '') + ' · ' + timeLabel(Date.now())) + '</small></div>' +
      '<div class="rmeta"><span>' + esc(billCtx.kind === 'parcel' ? t('parcel') : t('table') + ' ' + (billCtx.table || '—')) + '</span><span></span></div>' +
      '<table><tbody>' + items + '</tbody></table>' +
      '<div class="rfoot">' + esc(t('orderSlip')) + '</div></div>';
    openSheet(
      '<h3>' + esc(t('orderSlip')) + '</h3>' +
      '<p class="sheet-sub">' + esc(billCtx.kind === 'parcel' ? t('parcel') : t('table') + ' ' + (billCtx.table || '—')) + '</p>' +
      '<div style="margin-top:12px">' + slip + '</div>' +
      '<div class="btn-row" style="margin-top:12px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('back')) + '</button>' +
      '<button class="btn btn-primary" data-act="printSlip">' + esc(t('print')) + '</button>' +
      '</div>'
    );
    ACT._slip = slip;
  };

  ACT.printSlip = function () {
    if (ACT._slip) printHtml(ACT._slip);
  };

  /* ------------------------------------------------------------ scanning */
  ACT.scan = function () {
    var canScan = ('BarcodeDetector' in window) && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
    if (!canScan) {
      openSheet(
        '<h3>' + esc(t('scan')) + '</h3>' +
        '<p class="sheet-sub">' + esc(t('scanUnsupported')) + '</p>' +
        '<div class="field"><span>' + esc(t('code')) + '</span>' +
        '<input class="input input-lg" id="codeIn" inputmode="numeric" placeholder="8901234567890"></div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="codeLookup">' + esc(t('add')) + '</button>',
        { focus: '#codeIn' }
      );
      return;
    }
    openSheet(
      '<h3>' + esc(t('scan')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('scanHint')) + '</p>' +
      '<div style="margin-top:12px;border-radius:18px;overflow:hidden;background:#000">' +
      '<video id="scanVideo" playsinline muted style="width:100%;height:240px;object-fit:cover"></video></div>' +
      '<button class="btn btn-block" style="margin-top:12px" data-act="stopScan">' + esc(t('cancel')) + '</button>',
      { after: startScan }
    );
  };

  var scanStream = null, scanTimer = null;

  function stopScan() {
    if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
    if (scanStream) { scanStream.getTracks().forEach(function (tr) { tr.stop(); }); scanStream = null; }
  }

  function startScan() {
    var video = document.getElementById('scanVideo');
    if (!video) return;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (stream) {
      scanStream = stream;
      video.srcObject = stream;
      video.play().catch(function () {});
      var detector = new window.BarcodeDetector({ formats: ['ean_13', 'ean_8', 'code_128', 'upc_a', 'qr_code'] });
      scanTimer = setInterval(function () {
        detector.detect(video).then(function (codes) {
          if (!codes || !codes.length) return;
          var raw = codes[0].rawValue;
          stopScan();
          closeSheet();
          handleCode(raw);
        }).catch(function () {});
      }, 350);
    }).catch(function () {
      stopScan();
      toast(t('scanUnsupported'));
    });
  }

  ACT.stopScan = function () { stopScan(); closeSheet(); };

  ACT.codeLookup = function () {
    var code = (($('#codeIn') || {}).value || '').trim();
    closeSheet();
    if (code) handleCode(code);
  };

  function handleCode(code) {
    var item = S.items.filter(function (x) { return String(x.code || '') === String(code); })[0];
    if (!item) {
      toast(t('noItems') + ' · ' + code);
      return;
    }
    if (S.settings.btype === 'veg') { openWeightSheet(item, null); return; }
    addToCart(item, 1);
    toast(item.name + ' · ' + t('addedToCart'));
    render();
  }

  /* ======================================================================
     Screen: credit ledger
     ====================================================================== */
  function customerBalance(id) {
    var bal = 0;
    S.ledger.forEach(function (e) {
      if (e.customerId !== id) return;
      bal += e.type === 'credit' ? n(e.amount) : -n(e.amount);
    });
    return round2(bal);
  }

  SCREENS.credit = {
    render: function () {
      var out = outstanding();
      var list = S.customers.slice().sort(function (a, b) {
        return customerBalance(b.id) - customerBalance(a.id);
      });
      return '<div class="view-inner">' +
        '<div class="row between"><div><h1 class="page-title">' + esc(t('credit')) + '</h1>' +
        '<p class="page-sub">' + esc(list.length + ' ' + t('customers')) + '</p></div>' +
        '<button class="btn btn-primary btn-sm" data-act="newCustomer"><svg class="ic"><use href="#i-plus"/></svg>' + esc(t('add')) + '</button></div>' +
        '<div class="card card-hero" style="margin-top:12px">' +
        '<span class="hero-label">' + esc(t('owes')) + '</span>' +
        '<div class="hero-amount num"><span class="cur">₹</span>' + esc(num(round2(out.total))) + '</div>' +
        '<p class="small" style="margin-top:6px">' + esc(list.filter(function (c) { return customerBalance(c.id) > 0; }).length + ' ' + t('customers')) + '</p>' +
        '</div>' +
        (list.length
          ? '<div class="list">' + list.map(function (c) {
              var bal = customerBalance(c.id);
              return '<button class="lrow" data-act="openCustomer" data-id="' + esc(c.id) + '">' +
                '<span class="avatar">' + esc((c.name || '?').slice(0, 1).toUpperCase()) + '</span>' +
                '<span class="lmain"><b>' + esc(c.name) + '</b><small>' + esc(c.phone || '') + '</small></span>' +
                '<span class="lend num" style="color:' + (bal > 0 ? 'var(--danger)' : 'var(--muted)') + '">' + esc(money(bal)) + '</span></button>';
            }).join('') + '</div>'
          : '<div class="empty"><b>' + esc(t('noCustomers')) + '</b>' + esc(t('newCustomer')) + '</div>') +
        '</div>';
    }
  };

  ACT.newCustomer = function () {
    openSheet(
      '<h3>' + esc(t('newCustomer')) + '</h3>' +
      '<div class="field"><span>' + esc(t('customerName')) + ' *</span>' +
      '<input class="input input-lg" id="cuName" placeholder="' + esc(t('name')) + '"></div>' +
      '<div class="field"><span>' + esc(t('customerPhone')) + '</span>' +
      '<input class="input" id="cuPhone" type="tel" inputmode="numeric" placeholder="98765 43210"></div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="saveCustomer">' + esc(t('save')) + '</button></div>',
      { focus: '#cuName' }
    );
  };

  ACT.saveCustomer = function () {
    var nm = (($('#cuName') || {}).value || '').trim();
    if (!nm) { toast(t('customerName') + ' — ' + t('required')); return; }
    var cust = { id: uid('cu'), name: nm, phone: (($('#cuPhone') || {}).value || '').trim(), created: Date.now() };
    S.customers.push(cust);
    save(true);
    closeSheet();
    go('customer/' + cust.id);
  };

  ACT.openCustomer = function (btn) { go('customer/' + btn.getAttribute('data-id')); };

  SCREENS.customer = {
    render: function (id) {
      var c = S.customers.filter(function (x) { return x.id === id; })[0];
      if (!c) return '<div class="empty"><b>' + esc(t('noData')) + '</b></div>';
      var bal = customerBalance(c.id);
      var entries = S.ledger.filter(function (e) { return e.customerId === c.id; })
        .sort(function (a, b) { return b.ts - a.ts; });
      return '<div class="view-inner">' +
        '<div class="card card-hero">' +
        '<span class="hero-label">' + esc(c.name) + '</span>' +
        '<div class="hero-amount num"><span class="cur">₹</span>' + esc(num(Math.abs(bal))) + '</div>' +
        '<p class="small" style="margin-top:6px">' + esc(bal > 0 ? t('owes') : t('paid')) + (c.phone ? ' · ' + esc(c.phone) : '') + '</p>' +
        '</div>' +
        '<div class="btn-row" style="margin-top:12px">' +
        '<button class="btn" data-act="remind" data-id="' + esc(c.id) + '"><svg class="ic"><use href="#i-whatsapp"/></svg>' + esc(t('reminder')) + '</button>' +
        '<button class="btn btn-primary" data-act="recordPayment" data-id="' + esc(c.id) + '">' + esc(t('received')) + '</button>' +
        '</div>' +
        (c.phone ? '<a class="btn btn-ghost btn-block" style="margin-top:10px" href="tel:' + esc(c.phone.replace(/\s/g, '')) + '">' + esc(c.phone) + '</a>' : '') +
        '<div class="section-title">' + esc(t('transactions')) + '</div>' +
        (entries.length ? '<div class="list">' + entries.map(function (e) {
          var isCredit = e.type === 'credit';
          return '<div class="lrow">' +
            '<span class="avatar" style="color:' + (isCredit ? 'var(--danger)' : 'var(--ok)') + '">' + (isCredit ? '−' : '+') + '</span>' +
            '<span class="lmain"><b>' + esc(isCredit ? (e.note || t('bill')) : t('received')) + '</b>' +
            '<small>' + esc(dayLabel(dayKey(e.ts)) + ' · ' + timeLabel(e.ts)) + '</small></span>' +
            '<span class="lend num">' + esc(money(e.amount)) + '</span></div>';
        }).join('') + '</div>' : '<div class="empty"><b>' + esc(t('noData')) + '</b></div>') +
        '</div>';
    }
  };

  ACT.recordPayment = function (btn) {
    var id = btn.getAttribute('data-id');
    var bal = customerBalance(id);
    openSheet(
      '<h3>' + esc(t('received')) + '</h3>' +
      '<p class="sheet-sub">' + esc(t('balance') + ' · ' + money(bal)) + '</p>' +
      '<div class="field"><span>' + esc(t('amountRupees')) + '</span>' +
      '<input class="input input-lg num" id="payAmt" type="number" inputmode="decimal" value="' + (bal > 0 ? bal : '') + '"></div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="savePayment" data-id="' + esc(id) + '">' + esc(t('save')) + '</button></div>',
      { focus: '#payAmt' }
    );
  };

  ACT.savePayment = function (btn) {
    var id = btn.getAttribute('data-id');
    var amt = round2((($('#payAmt') || {}).value || 0));
    if (!amt || amt <= 0) { toast(t('amount')); return; }
    S.ledger.push({ id: uid('lg'), ts: Date.now(), customerId: id, type: 'payment', amount: amt, note: t('received') });
    save(true);
    closeSheet();
    toast(t('saved'));
    render();
  };

  ACT.remind = function (btn) {
    var id = btn.getAttribute('data-id');
    var c = S.customers.filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    var bal = customerBalance(id);
    var shop = S.settings.shop || {};
    var msg = lang() === 'te'
      ? 'నమస్తే ' + c.name + ' గారు, ' + (shop.name || '') + ' నుండి. మీ బాకీ ' + money(bal) + '. వీలైతే చెల్లించండి. ధన్యవాదాలు.' +
        (shop.upi ? '\nUPI: ' + shop.upi : '')
      : 'Hello ' + c.name + ', this is ' + (shop.name || 'our shop') + '. Your pending balance is ' + money(bal) + '. Please pay when convenient. Thank you.' +
        (shop.upi ? '\nUPI: ' + shop.upi : '');
    var phone = (c.phone || '').replace(/\D/g, '');
    var url = 'https://wa.me/' + (phone.length >= 10 ? '91' + phone.slice(-10) : '') + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank');
  };

  /* ======================================================================
     Screen: day end
     ====================================================================== */
  var dayendKey = '';

  SCREENS.dayend = {
    render: function () {
      var key = dayendKey || dayKey();
      var d = dayTotals(key);
      var bills = billsOfDay(key).sort(function (a, b) { return b.ts - a.ts; });
      var itemMap = {};
      bills.forEach(function (b) {
        (b.items || []).forEach(function (l) {
          var k = l.name;
          if (!itemMap[k]) itemMap[k] = { name: l.name, qty: 0, amount: 0, unit: l.unit };
          itemMap[k].qty += n(l.qty);
          itemMap[k].amount += n(l.amount);
        });
      });
      var top = Object.keys(itemMap).map(function (k) { return itemMap[k]; })
        .sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5);
      var imported = (S.counterDays[key] || {});
      var others = Object.keys(imported).filter(function (id) { return id !== S.settings.counterId; })
        .map(function (id) { return imported[id]; });
      var combinedTotal = round2(d.total + others.reduce(function (a, o) { return a + n(o.total); }, 0));
      var counterHtml =
        '<div class="section-title">' + esc(t('counter')) + '</div>' +
        '<div class="card">' +
        '<div class="row between"><b>' + esc(S.settings.counterName || '') + '</b>' +
        '<span class="badge brand">' + esc(S.settings.counterPrefix || '') + '</span></div>' +
        '<div class="row between" style="margin-top:8px"><span class="small muted">' + esc(t('thisCounter')) + '</span>' +
        '<b class="num">' + esc(money(d.total)) + '</b></div>' +
        (others.length
          ? others.map(function (o) {
              return '<div class="row between" style="margin-top:4px"><span class="small muted">' +
                esc((o.name || t('otherCounters')) + (o.prefix ? ' · ' + o.prefix : '')) + '</span>' +
                '<b class="num">' + esc(money(o.total)) + '</b></div>';
            }).join('') +
            '<div class="row between" style="margin-top:10px;border-top:1px dashed var(--line-strong);padding-top:10px">' +
            '<b>' + esc(t('combinedDay')) + '</b><b class="num">' + esc(money(combinedTotal)) + '</b></div>'
          : '') +
        '</div>' +
        '<div class="btn-row" style="margin-top:10px">' +
        '<button class="btn btn-sm" data-act="exportDay">' + esc(t('exportDay')) + '</button>' +
        '<label class="btn btn-sm" style="cursor:pointer">' + esc(t('importDay')) +
        '<input type="file" id="dayFile" accept="application/json,.json" style="display:none"></label>' +
        '</div>';

      var gstBills = bills.filter(function (b) { return b.gst && b.gst.on; });
      var gstRowsMap = {};
      gstBills.forEach(function (b) {
        (b.gst.rows || []).forEach(function (r) {
          var k = String(r.rate);
          if (!gstRowsMap[k]) gstRowsMap[k] = { rate: r.rate, taxable: 0, cgst: 0, sgst: 0 };
          gstRowsMap[k].taxable = round2(gstRowsMap[k].taxable + n(r.taxable));
          gstRowsMap[k].cgst = round2(gstRowsMap[k].cgst + n(r.cgst));
          gstRowsMap[k].sgst = round2(gstRowsMap[k].sgst + n(r.sgst));
        });
      });
      var gstList = Object.keys(gstRowsMap).map(function (k) { return gstRowsMap[k]; }).sort(function (a, b) { return a.rate - b.rate; });
      var gstHtml = gstBills.length
        ? '<div class="section-title">' + esc(t('gstSummary')) + '</div>' +
          '<div class="card"><div class="list">' + gstList.map(function (r) {
            return '<div class="lrow"><span class="lmain"><b>' + r.rate + '%</b><small>' + esc(t('taxable') + ' ' + money(r.taxable)) + '</small></span>' +
              '<span class="lend num">' + esc(money(r.cgst)) + ' + ' + esc(money(r.sgst)) + '</span></div>';
          }).join('') + '</div>' +
          '<div class="row between" style="margin-top:10px"><span>' + esc(t('taxable')) + '</span><b class="num">' +
          esc(money(gstList.reduce(function (a, r) { return a + r.taxable; }, 0))) + '</b></div>' +
          '<div class="row between" style="margin-top:4px"><span>' + esc(t('cgst')) + ' + ' + esc(t('sgst')) + '</span><b class="num">' +
          esc(money(gstList.reduce(function (a, r) { return a + r.cgst + r.sgst; }, 0))) + '</b></div></div>'
        : '';

      var exp = S.expenses.filter(function (e) { return dayKey(e.ts) === key; }).sort(function (a, b) { return b.ts - a.ts; });
      var expTotal = round2(exp.reduce(function (a, e) { return a + n(e.amount); }, 0));
      var expHtml = (exp.length
        ? '<div class="list">' + exp.map(function (e) {
            return '<div class="lrow"><span class="avatar">−</span>' +
              '<span class="lmain"><b>' + esc(e.note || t('expenses')) + '</b><small>' + esc(timeLabel(e.ts)) + '</small></span>' +
              '<span class="lend num">' + esc(money(e.amount)) + '</span>' +
              '<button class="cdel" data-act="delExpense" data-id="' + esc(e.id) + '" aria-label="' + esc(t('delete')) + '"><svg class="ic"><use href="#i-trash"/></svg></button>' +
              '</div>';
          }).join('') + '</div>'
        : '<div class="empty"><b>' + esc(t('noExpenses')) + '</b></div>') +
        '<div class="discrow">' +
        '<div class="dl"><span>' + esc(t('cashAfter')) + '</span><b class="num">' + esc(money(round2(d.cash - expTotal))) + '</b></div>' +
        '<button class="btn btn-sm btn-gold" data-act="openExpense">' + esc(t('addExpense')) + '</button>' +
        '</div>';

      var sum = d.cash + d.upi + d.credit;
      var pct = function (v) { return sum > 0 ? Math.round((v / sum) * 100) : 0; };

      return '<div class="view-inner">' +
        '<div class="row between"><div><h1 class="page-title">' + esc(t('dayEnd')) + '</h1>' +
        '<p class="page-sub">' + esc(dayLabel(key)) + '</p></div>' +
        '<div class="row" style="gap:6px">' +
        '<button class="icon-btn" data-act="dayPrev"><svg class="ic"><use href="#i-back"/></svg></button>' +
        '<button class="icon-btn" data-act="dayNext"><svg class="ic" style="transform:rotate(180deg)"><use href="#i-back"/></svg></button>' +
        '</div></div>' +

        '<div class="card card-hero" style="margin-top:12px">' +
        '<span class="hero-label">' + esc(t('todaySales')) + '</span>' +
        '<div class="hero-amount num"><span class="cur">₹</span>' + esc(num(round2(d.total))) + '</div>' +
        '<div class="hero-grid">' +
        '<div class="hero-cell"><span>' + esc(t('bills')) + '</span><b class="num">' + num(d.count) + '</b></div>' +
        '<div class="hero-cell"><span>' + esc(t('avgBill')) + '</span><b class="num">' + esc(money(d.count ? d.total / d.count : 0)) + '</b></div>' +
        '<div class="hero-cell"><span>' + esc(t('itemsCount')) + '</span><b class="num">' + num(Math.round(d.items)) + '</b></div>' +
        '</div></div>' +

        '<div class="stat-grid three">' +
        '<div class="stat"><span>' + esc(t('cash')) + '</span><b class="num">' + esc(money(d.cash)) + '</b></div>' +
        '<div class="stat"><span>' + esc(t('upi')) + '</span><b class="num">' + esc(money(d.upi)) + '</b></div>' +
        '<div class="stat"><span>' + esc(t('onCredit')) + '</span><b class="num">' + esc(money(d.credit)) + '</b></div>' +
        '</div>' +
        '<div class="bar"><i class="bcash" style="width:' + pct(d.cash) + '%"></i><i class="bupi" style="width:' + pct(d.upi) + '%"></i><i class="bcredit" style="width:' + pct(d.credit) + '%"></i></div>' +

        counterHtml + gstHtml +
        '<div class="section-title">' + esc(t('expensesToday')) + '</div>' +
        expHtml +
        '<div class="section-title">' + esc(t('topItems')) + '</div>' +
        (top.length ? '<div class="list">' + top.map(function (x) {
          return '<div class="lrow"><span class="avatar">' + esc((x.name || '?').slice(0, 1).toUpperCase()) + '</span>' +
            '<span class="lmain"><b>' + esc(x.name) + '</b><small>' + esc(round2(x.qty) + ' ' + (x.unit || '')) + '</small></span>' +
            '<span class="lend num">' + esc(money(x.amount)) + '</span></div>';
        }).join('') + '</div>' : '<div class="empty"><b>' + esc(t('noData')) + '</b></div>') +

        '<div class="section-title">' + esc(t('billHistory')) + '</div>' +
        (bills.length ? '<div class="list">' + bills.map(function (b) {
          return '<button class="lrow" data-act="openBill" data-id="' + esc(b.id) + '">' +
            '<span class="avatar">#' + esc(b.no) + '</span>' +
            '<span class="lmain"><b>' + esc(b.customerName || itemsLabel((b.items || []).length)) + '</b>' +
            '<small>' + esc(timeLabel(b.ts) + ' · ' + t(b.pay && b.pay.mode === 'credit' ? 'onCredit' : (b.pay ? b.pay.mode : 'cash'))) + '</small></span>' +
            '<span class="lend num">' + esc(money(b.total)) + '</span></button>';
        }).join('') + '</div>' : '<div class="empty"><b>' + esc(t('noBills')) + '</b></div>') +
        '</div>';
    }
  };

  ACT.openExpense = function () {
    openSheet(
      '<h3>' + esc(t('addExpense')) + '</h3>' +
      '<div class="field"><span>₹</span>' +
      '<input class="input input-lg" id="expAmt" type="number" inputmode="decimal" step="1" placeholder="0"></div>' +
      '<div class="field"><span>' + esc(t('expenses')) + '</span>' +
      '<input class="input" id="expNote" placeholder="' + esc(t('expenseNote')) + '"></div>' +
      '<div class="btn-row" style="margin-top:16px">' +
      '<button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button>' +
      '<button class="btn btn-primary" data-act="saveExpense">' + esc(t('save')) + '</button>' +
      '</div>',
      { focus: '#expAmt' }
    );
  };
  ACT.saveExpense = function () {
    var amt = round2(($('#expAmt') || {}).value || 0);
    if (!(amt > 0)) { toast(t('amountRupees') + ' — ' + t('required')); return; }
    var note = (($('#expNote') || {}).value || '').trim();
    S.expenses.push({ id: uid('ex'), ts: Date.now(), amount: amt, note: note });
    save(true);
    closeSheet();
    toast(t('saved'));
    render();
  };
  ACT.delExpense = function (btn) {
    var id = btn.getAttribute('data-id');
    S.expenses = S.expenses.filter(function (e) { return e.id !== id; });
    save(true);
    render();
  };

  ACT.exportDay = function () {
    var key = dayendKey || dayKey();
    var d = dayTotals(key);
    var bills = billsOfDay(key);
    var gst = { taxable: 0, cgst: 0, sgst: 0, rows: [] };
    bills.filter(function (b) { return b.gst && b.gst.on; }).forEach(function (b) {
      gst.taxable = round2(gst.taxable + n(b.gst.taxable));
      gst.cgst = round2(gst.cgst + n(b.gst.cgst));
      gst.sgst = round2(gst.sgst + n(b.gst.sgst));
    });
    var payload = {
      app: 'sv-prime-billing-day', version: APP_VERSION, day: key,
      counterId: S.settings.counterId, counterName: S.settings.counterName || '',
      counterPrefix: S.settings.counterPrefix || '',
      total: round2(d.total), cash: round2(d.cash), upi: round2(d.upi), credit: round2(d.credit),
      count: d.count, gst: gst, exported: new Date().toISOString()
    };
    var name = 'sv-billing-' + key + '-' + String(S.settings.counterPrefix || 'c1').toLowerCase() + '.json';
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1200);
    toast(t('exportDone'));
  };

  document.addEventListener('change', function (ev) {
    var el2 = ev.target;
    if (!el2 || el2.id !== 'dayFile' || !el2.files || !el2.files[0]) return;
    var file = el2.files[0];
    var reader = new FileReader();
    reader.onload = function () {
      var data = null;
      try { data = JSON.parse(String(reader.result || '')); } catch (e) { data = null; }
      if (!data || data.app !== 'sv-prime-billing-day' || !data.day || !data.counterId) { toast(t('dayFileBad')); return; }
      if (data.counterId === S.settings.counterId) { toast(t('dayFileBad')); return; }
      if (!S.counterDays[data.day]) S.counterDays[data.day] = {};
      S.counterDays[data.day][data.counterId] = {
        name: data.counterName || t('otherCounters'), prefix: data.counterPrefix || '', total: round2(data.total),
        cash: round2(data.cash), upi: round2(data.upi), credit: round2(data.credit),
        count: n(data.count), gst: data.gst || null, at: Date.now()
      };
      save(true);
      toast(t('importedDay'));
      render();
    };
    reader.readAsText(file);
  });

  ACT.dayPrev = function () {
    var key = dayendKey || dayKey();
    var p = key.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] - 1);
    dayendKey = dayKey(d.getTime());
    render();
  };
  ACT.dayNext = function () {
    var key = dayendKey || dayKey();
    var p = key.split('-').map(Number);
    var d = new Date(p[0], p[1] - 1, p[2] + 1);
    var next = dayKey(d.getTime());
    dayendKey = next > dayKey() ? dayKey() : next;
    render();
  };

  /* ======================================================================
     Screen: settings
     ====================================================================== */
  SCREENS.settings = {
    render: function () {
      var sh = S.settings.shop || {};
      var typeKey = S.settings.btype || 'kirana';
      var typesHtml = Object.keys(TYPES).map(function (k) {
        return '<button class="chip" data-act="setType" data-type="' + k + '" aria-pressed="' + (typeKey === k) + '">' +
          esc(TYPES[k][lang()]) + '</button>';
      }).join('');
      return '<div class="view-inner">' +
        '<h1 class="page-title">' + esc(t('settings')) + '</h1>' +
        '<p class="page-sub">' + esc(t('yourShop')) + '</p>' +

        '<div class="card" style="margin-top:14px">' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('shopName')) + '</span>' +
        '<input class="input" id="sShop" value="' + esc(sh.name || '') + '"></div>' +
        '<div class="field"><span>' + esc(t('ownerName')) + '</span>' +
        '<input class="input" id="sOwner" value="' + esc(sh.owner || '') + '"></div>' +
        '<div class="inline-2">' +
        '<div class="field"><span>' + esc(t('phone')) + '</span>' +
        '<input class="input" id="sPhone" type="tel" inputmode="numeric" value="' + esc(sh.phone || '') + '"></div>' +
        '<div class="field"><span>' + esc(t('upiId')) + '</span>' +
        '<input class="input" id="sUpi" value="' + esc(sh.upi || '') + '" autocapitalize="off" spellcheck="false"></div>' +
        '</div>' +
        '<div class="field"><span>' + esc(t('address')) + '</span>' +
        '<input class="input" id="sAddr" value="' + esc(sh.address || '') + '"></div>' +
        '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="saveShop">' + esc(t('save')) + '</button>' +
        '<p class="input-hint">' + esc(t('upiHint')) + '</p>' +
        '</div>' +

        '<div class="section-title">' + esc(t('shopType')) + '</div>' +
        '<div class="sgroup">' +
        '<button class="srow" data-act="openTypePicker"><svg class="ic"><use href="#i-store"/></svg>' +
        '<span style="flex:1"><b>' + esc(TYPES[typeKey] ? TYPES[typeKey][lang()] : '') + '</b>' +
        '<small>' + esc(groupLabel(TYPES[typeKey] ? TYPES[typeKey].group : '')) + '</small></span>' +
        '<svg class="ic" style="color:var(--muted)"><use href="#i-edit"/></svg></button>' +
        '<button class="srow" data-act="runSetup"><svg class="ic"><use href="#i-check"/></svg>' +
        '<span style="flex:1"><b>' + esc(t('runSetup')) + '</b><small>' + esc(t('skipSetup')) + '</small></span></button>' +
        '</div>' +

        '<div class="section-title">' + esc(t('language')) + ' · ' + esc(t('theme')) + '</div>' +
        '<div class="inline-2">' +
        '<div class="seg">' +
        '<button data-act="setLang" data-lang="en" aria-pressed="' + (lang() === 'en') + '">English</button>' +
        '<button data-act="setLang" data-lang="te" aria-pressed="' + (lang() === 'te') + '">తెలుగు</button>' +
        '</div>' +
        '<div class="seg">' +
        '<button data-act="setTheme" data-theme="light" aria-pressed="' + (S.settings.theme !== 'dark') + '">' + esc(t('themeLight')) + '</button>' +
        '<button data-act="setTheme" data-theme="dark" aria-pressed="' + (S.settings.theme === 'dark') + '">' + esc(t('themeDark')) + '</button>' +
        '</div>' +
        '</div>' +

        '<div class="section-title">' + esc(t('gstType')) + '</div>' +
        '<div class="card">' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('gstin')) + '</span>' +
        '<input class="input" id="sGstin" value="' + esc(sh.gstin || '') + '" autocapitalize="characters" spellcheck="false" placeholder="36ABCDE1234F1Z5"></div>' +
        '<div class="seg">' +
        [['off', t('gstOff')], ['regular', t('gstRegular')], ['composition', t('gstComposition')]].map(function (o) {
          return '<button data-act="setGstMode" data-mode="' + o[0] + '" aria-pressed="' + ((S.settings.gstMode || 'off') === o[0]) + '">' + esc(o[1]) + '</button>';
        }).join('') +
        '</div>' +
        (sh.gstin ? '<p class="input-hint">' + esc(t('state') + ': ' + gstStateOf(sh.gstin)) + '</p>' : '') +
        (S.settings.gstMode === 'composition' ? '<p class="input-hint">' + esc(t('compositionLine')) + '</p>' : '') +
        '<button class="btn btn-primary btn-block btn-sm" style="margin-top:10px" data-act="saveGst">' + esc(t('save')) + '</button>' +
        '</div>' +

        '<div class="section-title">' + esc(t('counter')) + '</div>' +
        '<div class="card">' +
        '<div class="inline-2">' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('counterName')) + '</span>' +
        '<input class="input" id="sCtrName" value="' + esc(S.settings.counterName || '') + '" placeholder="Counter 1"></div>' +
        '<div class="field" style="margin-top:0"><span>' + esc(t('counterPrefix')) + '</span>' +
        '<input class="input" id="sCtrPrefix" value="' + esc(S.settings.counterPrefix || '') + '" placeholder="C1" maxlength="4"></div>' +
        '</div>' +
        '<button class="btn btn-primary btn-block btn-sm" style="margin-top:10px" data-act="saveCounter">' + esc(t('save')) + '</button>' +
        '</div>' +

        '<div class="section-title">' + esc(t('printSize')) + '</div>' +
        '<div class="seg">' +
        [['58', '58 mm'], ['80', '80 mm'], ['a5', 'A5'], ['a4', 'A4']].map(function (o) {
          return '<button data-act="setPrint" data-size="' + o[0] + '" aria-pressed="' + ((S.settings.printSize || '58') === o[0]) + '">' + o[1] + '</button>';
        }).join('') +
        '</div>' +

        '<div class="section-title">' + esc(t('backup')) + '</div>' +
        '<div class="sgroup">' +
        '<button class="srow" data-act="backup"><svg class="ic"><use href="#i-download"/></svg>' +
        '<span style="flex:1"><b>' + esc(t('backup')) + '</b><small>' +
        esc(S.meta.lastBackup
          ? t('lastBackup') + ': ' + S.meta.lastBackup.name + ' · ' + dayLabel(dayKey(S.meta.lastBackup.at))
          : t('backupHint')) + '</small></span></button>' +
        '<label class="srow" style="cursor:pointer"><svg class="ic"><use href="#i-share"/></svg>' +
        '<span style="flex:1"><b>' + esc(t('restore')) + '</b><small>' + esc(t('restoreHint')) + '</small></span>' +
        '<input type="file" id="restoreFile" accept="application/json,.json" style="display:none"></label>' +
        '<button class="srow" data-act="install"><svg class="ic"><use href="#i-download"/></svg>' +
        '<span style="flex:1"><b>' + esc(t('install')) + '</b><small>' + esc(t('installHint')) + '</small></span></button>' +
        '</div>' +

        '<div class="section-title">' + esc(t('about')) + '</div>' +
        '<div class="sgroup">' +
        '<div class="srow"><span style="flex:1"><b>SV Prime Billing</b><small>' + esc(t('version') + ' ' + APP_VERSION + ' · ' + t('offlineReady')) + '</small></span></div>' +
        '<button class="srow" data-act="resetAll" style="color:var(--danger)"><svg class="ic" style="color:var(--danger)"><use href="#i-trash"/></svg>' +
        '<span style="flex:1"><b>' + esc(t('reset')) + '</b></span></button>' +
        '</div>' +
        '</div>';
    }
  };

  var pickGroup = 'daily';
  function groupLabel(key) {
    var g = GROUPS.filter(function (x) { return x.key === key; })[0];
    return g ? (g[lang()] || g.en) : '';
  }

  function typePickerHtml() {
    var chips = GROUPS.map(function (g) {
      return '<button class="chip" data-act="typePickGroup" data-group="' + g.key + '" aria-pressed="' + (pickGroup === g.key) + '">' +
        esc(g[lang()] || g.en) + '</button>';
    }).join('');
    var cards = typesInGroup(pickGroup).map(function (k) {
      var x = TYPES[k];
      return '<button class="btype" data-act="typePick" data-type="' + k + '" aria-pressed="' + (S.settings.btype === k) + '">' +
        '<span class="bt-ic"><svg class="ic"><use href="#' + x.icon + '"/></svg></span>' +
        '<b>' + esc(x[lang()]) + '</b><small>' + esc(lang() === 'te' ? x.blurbTe : x.blurbEn) + '</small></button>';
    }).join('');
    return '<h3>' + esc(t('shopType')) + '</h3>' +
      '<p class="sheet-sub">' + esc(TYPES[S.settings.btype] ? TYPES[S.settings.btype][lang()] : '') + '</p>' +
      '<div class="chiprow">' + chips + '</div>' +
      '<div class="btype-grid" style="margin-top:10px">' + cards + '</div>' +
      '<div class="btn-row" style="margin-top:14px"><button class="btn" data-act="closeSheet">' + esc(t('cancel')) + '</button></div>';
  }

  ACT.openTypePicker = function () {
    pickGroup = (TYPES[S.settings.btype] && TYPES[S.settings.btype].group) || 'daily';
    openSheet(typePickerHtml());
  };

  ACT.typePickGroup = function (btn) {
    pickGroup = btn.getAttribute('data-group');
    var sheet = document.getElementById('sheet');
    if (sheet) sheet.innerHTML = '<div class="sheet-grip"></div>' + typePickerHtml();
  };

  ACT.typePick = function (btn) {
    var k = btn.getAttribute('data-type');
    if (!TYPES[k]) return;
    S.settings.btype = k;
    save(true);
    closeSheet();
    render();
    toast(TYPES[k][lang()]);
  };

  ACT.runSetup = function () {
    setupStep = 1;
    setupErr = '';
    setupErrField = '';
    S.settings.onboarded = false;
    save(true);
    closeSheet();
    go('setup', true);
  };

  ACT.openDemo = function () {
    var base = location.pathname + location.search.replace(/([?&])demo=1/g, '');
    location.href = location.pathname + '?demo=1#/home';
  };

  ACT.exitDemo = function () {
    location.href = location.pathname;
  };

  ACT.saveShop = function () {
    var upi = (($('#sUpi') || {}).value || '').trim();
    if (upi && upi.indexOf('@') < 0) { toast(t('upiHint')); return; }
    S.settings.shop = {
      name: (($('#sShop') || {}).value || '').trim(),
      owner: (($('#sOwner') || {}).value || '').trim(),
      phone: (($('#sPhone') || {}).value || '').trim(),
      address: (($('#sAddr') || {}).value || '').trim(),
      upi: upi,
      gstin: S.settings.shop.gstin || ''
    };
    save(true);
    applyChrome();
    toast(t('saved'));
  };

  ACT.setType = function (btn) {
    S.settings.btype = btn.getAttribute('data-type');
    save(true);
    render();
    toast(TYPES[S.settings.btype][lang()]);
  };

  var STATE_BY_CODE = {
    '01': 'Jammu and Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh', '05': 'Uttarakhand',
    '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh', '10': 'Bihar', '11': 'Sikkim',
    '12': 'Arunachal Pradesh', '13': 'Nagaland', '14': 'Manipur', '15': 'Mizoram', '16': 'Tripura',
    '17': 'Meghalaya', '18': 'Assam', '19': 'West Bengal', '20': 'Jharkhand', '21': 'Odisha',
    '22': 'Chhattisgarh', '23': 'Madhya Pradesh', '24': 'Gujarat', '26': 'Dadra and Nagar Haveli and Daman and Diu',
    '27': 'Maharashtra', '29': 'Karnataka', '30': 'Goa', '31': 'Lakshadweep', '32': 'Kerala',
    '33': 'Tamil Nadu', '34': 'Puducherry', '35': 'Andaman and Nicobar Islands', '36': 'Telangana',
    '37': 'Andhra Pradesh', '38': 'Ladakh'
  };
  function gstStateOf(gstin) {
    var code = String(gstin || '').slice(0, 2);
    return STATE_BY_CODE[code] || '';
  }
  function validGstin(v) {
    return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z][Z][0-9A-Z]$/.test(String(v || '').toUpperCase());
  }

  ACT.setGstMode = function (btn) {
    var mode = btn.getAttribute('data-mode');
    var gstin = (($('#sGstin') || {}).value || '').trim().toUpperCase();
    if (mode !== 'off' && gstin && !validGstin(gstin)) { toast(t('gstinBad')); return; }
    S.settings.gstMode = mode;
    if (gstin) S.settings.shop.gstin = gstin;
    save(true);
    render();
  };

  ACT.saveGst = function () {
    var gstin = (($('#sGstin') || {}).value || '').trim().toUpperCase();
    if (gstin && !validGstin(gstin)) { toast(t('gstinBad')); return; }
    S.settings.shop.gstin = gstin;
    if (!gstin) S.settings.gstMode = 'off';
    save(true);
    toast(t('saved'));
    render();
  };

  ACT.saveCounter = function () {
    var name = (($('#sCtrName') || {}).value || '').trim() || 'Counter 1';
    var prefix = (($('#sCtrPrefix') || {}).value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4) || 'C1';
    S.settings.counterName = name;
    S.settings.counterPrefix = prefix;
    save(true);
    toast(t('counterSaved'));
    render();
  };

  ACT.setPrint = function (btn) {
    S.settings.printSize = btn.getAttribute('data-size');
    save(true);
    applyChrome();
    render();
  };

  ACT.setLang = function (btn) {
    S.settings.lang = btn.getAttribute('data-lang');
    save(true);
    render();
  };

  ACT.setTheme = function (btn) {
    S.settings.theme = btn.getAttribute('data-theme');
    save(true);
    render();
  };

  function backupName() {
    var shop = String((S.settings.shop && S.settings.shop.name) || 'shop')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24) || 'shop';
    return 'sv-billing-' + shop + '-' + dayKey() + '.json';
  }

  ACT.backup = function () {
    var name = backupName();
    var payload = JSON.stringify({
      app: 'sv-prime-billing', version: APP_VERSION, shop: (S.settings.shop || {}).name || '',
      exported: new Date().toISOString(), data: S
    }, null, 2);
    var blob = new Blob([payload], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      a.remove();
    }, 1200);
    S.meta.lastBackup = { name: name, at: Date.now(), bills: S.bills.length };
    save(true);
    render();
    toast(t('exportDone'));
  };

  function restoreFrom(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        var data = parsed && parsed.data ? parsed.data : parsed;
        if (!data || !data.settings || !Array.isArray(data.items)) throw new Error('bad file');
        S = data;
        S = loadFromObject(S);
        save(true);
        applyChrome();
        toast(t('imported'));
        render();
      } catch (e) {
        toast(t('importedBad'));
      }
    };
    reader.readAsText(file);
  }

  function loadFromObject(d) {
    var base = blankState();
    d.settings = Object.assign(base.settings, d.settings || {});
    d.settings.shop = Object.assign(base.settings.shop, (d.settings && d.settings.shop) || {});
    d.items = Array.isArray(d.items) ? d.items : [];
    d.bills = Array.isArray(d.bills) ? d.bills : [];
    d.customers = Array.isArray(d.customers) ? d.customers : [];
    d.ledger = Array.isArray(d.ledger) ? d.ledger : [];
    d.rates = d.rates && typeof d.rates === 'object' ? d.rates : {};
    d.counters = Object.assign(base.counters, d.counters || {});
    d.meta = Object.assign(base.meta, d.meta || {});
    return d;
  }

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'restoreFile') {
      restoreFrom(ev.target.files && ev.target.files[0]);
    }
  });

  ACT.resetAll = function () {
    if (!confirm(t('reset') + '?')) return;
    localStorage.removeItem(storeKey());
    S = blankState();
    setupStep = 1;
    cart = [];
    save(true);
    go('setup', true);
  };

  /* ======================================================================
     Demo data (only with ?demo=1 on an empty app, used for checks)
     ====================================================================== */
  function seedDemoShop() {
    S = blankState();
    S.settings.btype = 'kirana';
    S.settings.onboarded = true;
    S.settings.gstMode = 'regular';
    S.settings.counterName = 'Counter 1';
    S.settings.counterPrefix = 'C1';
    S.settings.printSize = '58';
    S.settings.shop = {
      name: 'SV PRIME KIRANA GENERAL STORE', owner: '',
      phone: '', address: 'Main Road, Kukatpally, Hyderabad',
      upi: 'svprimekirana@okicici', gstin: '36ABCDE1234F1Z5'
    };
    var rows = [
      ['Sona Masoori Rice', 58, 'kg', 5, '1006'],
      ['Toor Dal', 165, 'kg', 5, '0713'],
      ['Chana Dal', 95, 'kg', 5, '0713'],
      ['Urad Dal', 140, 'kg', 5, '0713'],
      ['Sunflower Oil 1 L', 149, 'l', 5, '1512'],
      ['Groundnut Oil 1 L', 210, 'l', 5, '1512'],
      ['Aashirvaad Atta 5 kg', 275, 'pcs', 5, '1101'],
      ['Sugar', 46, 'kg', 5, '1701'],
      ['Tata Salt 1 kg', 28, 'pcs', 5, '2501'],
      ['Milk 500 ml', 30, 'pcs', 0, '0401'],
      ['Curd 500 g', 35, 'pcs', 0, '0403'],
      ['Tea Powder 250 g', 140, 'pcs', 5, '0902'],
      ['Bath Soap', 45, 'pcs', 18, '3401'],
      ['Detergent 1 kg', 110, 'pcs', 18, '3402'],
      ['Biscuit Pack', 20, 'pcs', 18, '1905']
    ];
    S.items = rows.map(function (r) {
      return {
        id: uid('it'), name: r[0], nameTe: '', price: r[1], unit: r[2], gst: r[3], hsn: r[4],
        mrp: 0, code: '', category: '', fav: true, created: Date.now(), stock: null
      };
    });
    S.customers = [{ id: 'cu-demo-ramesh', name: 'Ramesh', phone: '9848012345', created: Date.now() }];

    var byName = function (nm) { return S.items.filter(function (x) { return x.name === nm; })[0]; };
    var mk = function (hour, minute, lines, mode, opts) {
      opts = opts || {};
      var d = new Date();
      var ts = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hour, minute).getTime();
      var items = [];
      var sub = 0;
      lines.forEach(function (l) {
        var it = byName(l[0]);
        var amount = round2(it.price * l[1]);
        sub += amount;
        items.push({
          itemId: it.id, name: it.name, qty: l[1], unit: it.unit, price: it.price,
          amount: amount, gst: it.gst, hsn: it.hsn, extra: ''
        });
      });
      sub = round2(sub);
      var total = Math.round(sub);
      S.counters.bill += 1;
      var pay = { mode: mode, cash: 0, upi: 0, credit: 0 };
      if (mode === 'cash') pay.cash = total;
      else if (mode === 'upi') pay.upi = total;
      else if (mode === 'credit') pay.credit = total;
      var gstRows = [];
      if (opts.gst) {
        var byRate = {};
        items.forEach(function (l) {
          var r = n(l.gst);
          if (!byRate[r]) byRate[r] = 0;
          byRate[r] = round2(byRate[r] + l.amount);
        });
        Object.keys(byRate).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
          var gross = byRate[r];
          var taxable = round2(gross / (1 + r / 100));
          var tax = round2(gross - taxable);
          var c = round2(tax / 2);
          gstRows.push({ rate: r, gross: gross, taxable: taxable, cgst: c, sgst: round2(tax - c), tax: tax });
        });
      }
      var bill = {
        id: uid('bl'), no: S.counters.bill, noText: 'C1-' + S.counters.bill, counter: 'Counter 1',
        ts: ts, items: items, subtotal: sub, discount: 0, roundOff: round2(total - sub), total: total,
        pay: pay, mode: mode,
        customerId: opts.cust ? opts.cust.id : '', customerName: opts.cust ? opts.cust.name : '',
        customerPhone: opts.cust ? opts.cust.phone : '',
        table: '', kind: 'dine', note: '',
        gst: {
          on: !!opts.gst, mode: opts.gst ? 'regular' : 'off', gstin: opts.gst ? S.settings.shop.gstin : '',
          rows: gstRows,
          taxable: round2(gstRows.reduce(function (a, r) { return a + r.taxable; }, 0)),
          cgst: round2(gstRows.reduce(function (a, r) { return a + r.cgst; }, 0)),
          sgst: round2(gstRows.reduce(function (a, r) { return a + r.sgst; }, 0))
        }
      };
      S.bills.push(bill);
      if (mode === 'credit' && opts.cust) {
        S.ledger.push({
          id: uid('lg'), ts: ts, customerId: opts.cust.id, type: 'credit',
          amount: total, billId: bill.id, note: 'Bill ' + bill.noText
        });
      }
      return bill;
    };

    mk(9, 15, [['Sona Masoori Rice', 2], ['Toor Dal', 1]], 'cash');
    mk(10, 40, [['Sunflower Oil 1 L', 1], ['Aashirvaad Atta 5 kg', 1], ['Sugar', 1]], 'upi');
    mk(12, 5, [['Milk 500 ml', 2], ['Curd 500 g', 1], ['Biscuit Pack', 2], ['Tea Powder 250 g', 1]], 'credit', { cust: S.customers[0] });
    mk(17, 30, [['Detergent 1 kg', 1], ['Bath Soap', 2], ['Tata Salt 1 kg', 2]], 'upi', { gst: true });
    save(true);
  }

  /* ======================================================================
     Boot
     ====================================================================== */
  function boot() {
    try { demoMode = new URLSearchParams(location.search).get('demo') === '1'; } catch (e) { demoMode = false; }
    S = load();
    if (demoMode && !S.settings.onboarded) { seedDemoShop(); save(true); }
    try {
      localStorage.setItem('__svb', '1');
      localStorage.removeItem('__svb');
    } catch (e) {
      storageBroken = true;
      var sb = $('#storebar');
      if (sb) sb.hidden = false;
    }
    var lb = $('#langBtn'); if (lb) lb.addEventListener('click', function () { ACT.toggleLang(); });
    var tb = $('#themeBtn'); if (tb) tb.addEventListener('click', function () { ACT.toggleTheme(); });
    var bb = $('#backBtn'); if (bb) bb.addEventListener('click', function () { ACT.back(); });
    applyChrome();
    render();

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function (e) { console.warn('sw', e); });
      });
    }
  }

  boot();
})();
