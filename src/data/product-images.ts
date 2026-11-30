/**
 * Product photos for the buying-guide posts, keyed by ASIN.
 *
 * The migrated guides still point at generated SVG placeholders. At render
 * time any placeholder sitting inside a link to one of these ASINs (or in the
 * same table row) is swapped for the photo below, so the content JSON stays
 * untouched. ASINs whose links are dead or point at the wrong product are
 * left out on purpose and keep their placeholder until the link is fixed.
 *
 * Same constraint as src/data/products.ts: these are Amazon CDN images, which
 * the Associates agreement only permits via the Product Advertising API.
 */
export const PRODUCT_IMAGES: Record<string, string> = {
  B07FDJMC9Q: 'https://m.media-amazon.com/images/I/71+8uTMDRFL._AC_SL1500_.jpg', // Ninja AF101 Air Fryer, 4 Qt Capacity, 4-in-1 Crisp, Roast, R
  B0C33CHG99: 'https://m.media-amazon.com/images/I/81R9sA3IyBL._AC_SL1500_.jpg', // Cosori TurboBlaze Air Fryer, 9-in-1, 6 Qt, PFAS-Free Ceramic
  B07VHFMZHJ: 'https://m.media-amazon.com/images/I/71GPWtT61gL._AC_SL1500_.jpg', // Instant Pot VORTEX Plus 6QT XL Air Fryer, 6-in-1 Air Fryer, 
  B07G3V9K17: 'https://m.media-amazon.com/images/I/51gck0ednrL._AC_SL1023_.jpg', // Philips Premium Airfryer XXL, Fat Removal Technology, 3lb/7q
  B077W6TX88: 'https://m.media-amazon.com/images/I/715xv7PPZ2L._AC_SL1500_.jpg', // Dash Compact Air Fryer - Healthy Cooking with Auto Shut-Off 
  B0786TJC33: 'https://m.media-amazon.com/images/I/71G-itWi-HL._AC_SL1500_.jpg', // hOmeLabs Beverage Refrigerator and Cooler, 120 Cans Capacity
  B0CS2WT2WM: 'https://m.media-amazon.com/images/I/81mOfKq9SCL._AC_SL1500_.jpg', // Feelfunn 50 Can Beverage Refrigerator, 1.3CuFt Mini Fridge w
  B0D6R78TYF: 'https://m.media-amazon.com/images/I/81JcIAHC3tL._AC_SL1500_.jpg', // Ca'Lefort 24 Beverage Fridge Under Counter, 180 Can Beverage
  B00P7QI4IM: 'https://m.media-amazon.com/images/I/81Ep5pYDu8L._AC_SL1500_.jpg', // Whynter Beverage Fridge, 127 Can, Glass Door, BR-130SB
  B0BWSJVTCJ: 'https://m.media-amazon.com/images/I/71vZk6aXveL._AC_SL1500_.jpg', // Vitamix Propel Series 750 Professional-Grade Blender, 4 Prog
  B0855B5Z6F: 'https://m.media-amazon.com/images/I/71RbmccXCUL._AC_SL1500_.jpg', // Ninja Professional Plus Blender, Auto-iQ, 1400W, 72oz Pitche
  B0BZK4TZJ2: 'https://m.media-amazon.com/images/I/41J8iw-NxzL._AC_SL1000_.jpg', // NutriBullet Special Edition NutriBullet Pro 900 - Watt Blend
  B07GJ24VXV: 'https://m.media-amazon.com/images/I/51mP5MKHIBL._AC_SL1080_.jpg', // Breville BBL620SIL Fresh and Furious Blender for Kitchens, S
  B000GIGZXM: 'https://m.media-amazon.com/images/I/61fMVeuyoeL._AC_SL1500_.jpg', // Blendtec Total Blender Classic (Black) & 75oz* FourSide Jar
  B0081PTLGU: 'https://m.media-amazon.com/images/I/71yPPaI6PgL._AC_SL1500_.jpg', // Hamilton Beach Wave Crusher Blender For Smoothies With 40 Oz
  B00XHXN54K: 'https://m.media-amazon.com/images/I/719Tg+tMdlL._AC_SL1500_.jpg', // Oster Pro 1200 Smoothie Blender with Glass Jar & 24oz To-Go 
  B0BPJQS63W: 'https://m.media-amazon.com/images/I/51gZg9CToFL._AC_SL1000_.jpg', // Technivorm Moccamaster 53923 KBGV Select 10-Cup Coffee Maker
  B07FDNBSNS: 'https://m.media-amazon.com/images/I/71PhMMe2PUL._AC_SL1500_.jpg', // Ninja 12-Cup Programmable Coffee Maker with Classic and Rich
  B0B1LB7Z99: 'https://m.media-amazon.com/images/I/71XAzIlBd2L._AC_SL1500_.jpg', // Ninja 14 Cup , Programmable Coffee Maker XL Pro with Permane
  B093DYPBYR: 'https://m.media-amazon.com/images/I/713zbtG35lL._AC_SL1500_.jpg', // Technivorm Moccamaster 53941 KBGV Select 10-Cup Coffee Maker
  B0768NNG4X: 'https://m.media-amazon.com/images/I/818rz3CIaFL._AC_SL1500_.jpg', // Hamilton Beach FlexBrew Trio 2-Way Coffee Maker, Compatible 
  B071WCB1T6: 'https://m.media-amazon.com/images/I/61moUe+FENL._AC_SL1500_.jpg', // TOSHIBA Countertop Microwave Oven, 1.2 Cu.Ft, 1000W, Black
  B01EIZSF6I: 'https://m.media-amazon.com/images/I/81TZMVXxBxL._AC_SL1500_.jpg', // Farberware 1.1 Cu. Ft. Countertop Microwave Oven – 1000 Watt
  B0C6NHVT5F: 'https://m.media-amazon.com/images/I/71aIpRuaU1L._AC_SL1500_.jpg', // Chefman Countertop Microwave Oven 1.1 Cu. Ft. Digital Stainl
  B07HGH1KG6: 'https://m.media-amazon.com/images/I/81gP22+jCVL._AC_SL1500_.jpg', // BLACK+DECKER Countertop Microwave Oven, 0.7 Cu.Ft, 700W, Sta
  B00BGTOHJO: 'https://m.media-amazon.com/images/I/71ciLJ4ftEL._AC_SL1500_.jpg', // Commercial Chef 0.7 Cu. Ft. Countertop Microwave Oven, CHM77
  B09S3XQQB4: 'https://m.media-amazon.com/images/I/71SdtHWfgDL._AC_SL1500_.jpg', // Nostalgia Countertop Microwave Oven with Easy Clean Interior
  B07HG9Y3VL: 'https://m.media-amazon.com/images/I/81A66Mk8+lL._AC_SL1500_.jpg', // BLACK+DECKER Microwave Oven Countertop, 1.1 Cu.Ft, 1000W, St
  B07VS476X8: 'https://m.media-amazon.com/images/I/71QwlJV-ToL._AC_SL1500_.jpg', // Farberware 0.7 Cu. Ft. Countertop Microwave Oven – 700 Watts
  B0DC8FRZZ5: 'https://m.media-amazon.com/images/I/61H38OPrpFL._AC_SL1500_.jpg', // Chefman Countertop Microwave Oven 0.9 Cu. Ft., 900 Watts wit
  B01M0TREAM: 'https://m.media-amazon.com/images/I/5154Vebi-TL._AC_SL1500_.jpg', // Chicago Metallic Professional 6-Cup Popover Pan with Armor-G
  B09557PWKM: 'https://m.media-amazon.com/images/I/518eXaKN7iL._AC_SL1024_.jpg', // Cuisinart AMB-6POP 6 Cup Popover Pan
  B00WX9KKTW: 'https://m.media-amazon.com/images/I/613HmVaeylL._AC_SL1500_.jpg', // Epica Bellemain Popover Pan, Nonstick Baking Pan for Perfect
  B0BHSZX927: 'https://m.media-amazon.com/images/I/71h7dM2aipL._AC_SL1500_.jpg', // Shellwei 2 Pcs 12 Cups Nonstick Popover Pan Muffin Cupcake P
  B0000VLYT0: 'https://m.media-amazon.com/images/I/91OnY9BSNYL._AC_SL1500_.jpg', // Norpro Nonstick Mini Popover Pan, 12 Count
  B008DS0UDI: 'https://m.media-amazon.com/images/I/81vBkneoHNL._AC_SL1500_.jpg', // USA Pans 6-Well Popover Pan
  B0000635XA: 'https://m.media-amazon.com/images/I/71dwD1MdoSL._AC_SL1500_.jpg', // KitchenAid Artisan, 5-Qt Tilt Head Stand Mixer, KSM150PS, Pi
  B0CRR325DW: 'https://m.media-amazon.com/images/I/51RHD5dXIYL._AC_SL1001_.jpg', // KitchenAid Classic Series 4.5 Quart Tilt-Head Stand Mixer K4
  B0758BQPY8: 'https://m.media-amazon.com/images/I/71-upEiDFZL._AC_SL1500_.jpg', // Hamilton Beach 4 Qt Electric Stand Mixer With 7 Speeds, Easy
  B09FZG6M9T: 'https://m.media-amazon.com/images/I/612uNe0+pdL._AC_SL1000_.jpg', // Cuisinart SM-50 Precision Master 5.5-Quart Stand Mixer White
  B0C59MGW5J: 'https://m.media-amazon.com/images/I/71DO8DZvK4L._AC_SL1500_.jpg', // KitchenAid Artisan, 5-Qt Tilt Head Stand Mixer, KSM150PS, Po
  B00004SGFW: 'https://m.media-amazon.com/images/I/51jpWoprCvL._AC_SL1280_.jpg', // KitchenAid Classic Series 4.5 Quart Tilt-Head Stand Mixer K4
  B0CJCKHQGK: 'https://m.media-amazon.com/images/I/61bZke6ZsJL._AC_SL1500_.jpg', // Bosch Universal Plus Stand Mixer 500 Watt, 6.5 Quarts with W
  B09HDT27F3: 'https://m.media-amazon.com/images/I/61m7KnZenWL._AC_SL1500_.jpg', // Cuisinart SMD-50CRM Precision Pro 5.5-Quart Digital Stand Mi
  B01LXC4JPJ: 'https://m.media-amazon.com/images/I/71BtySVK6kL._AC_SL1500_.jpg', // Cuisinart Stand Mixer, 12 Speed, 5.5 Quart Stainless Steel B
  B0G4731TLT: 'https://m.media-amazon.com/images/I/71Lpd5ceFDL._AC_SL1500_.jpg', // KUCCU Stand Mixer, 6.5 Qt 660W, 6-Speed Tilt-Head Food Dough
  B00005UP2L: 'https://m.media-amazon.com/images/I/71+lgOjOMtL._AC_SL1500_.jpg', // KitchenAid Artisan, 5-Qt Tilt Head Stand Mixer, KSM150PS, On
  B099F4321V: 'https://m.media-amazon.com/images/I/81plxu80mWL._AC_SL1500_.jpg', // EUHOMY 128 Can Mini Fridge, Beverage Refrigerator with Glass Door
  B0CRL251LR: 'https://m.media-amazon.com/images/I/81gWKWpz8GL._AC_SL1500_.jpg', // Icyglee 24 Inch Beverage Refrigerator, 180 Can, Glass Door
  B0CLLF2W9Y: 'https://m.media-amazon.com/images/I/81wpJz3yTjL._AC_SL1500_.jpg', // Manastin Beverage Refrigerator Cooler, 120 Cans, Glass Door
  B08CXPX5NQ: 'https://m.media-amazon.com/images/I/812jTwftdhL._AC_SL1500_.jpg', // Weili 20 Inch Under Counter Beverage Refrigerator, 120 Can
  B07TTHKLDD: 'https://m.media-amazon.com/images/I/81hDz9L-1fL._AC_SL1500_.jpg', // Phiestina Beverage Refrigerator 175 Cans, 24 inch, Glass Door
  B01N9RPCT5: 'https://m.media-amazon.com/images/I/81FY39jPUEL._AC_SL1500_.jpg', // Kalamera 24 inch Beverage Refrigerator, 154 Cans
  B07CTBHQZK: 'https://m.media-amazon.com/images/I/61Am3i23tGL._AC_SL1500_.jpg', // nutribullet Personal Blender, 600W, 24oz Cup, NBR-0601WM
  B0D629BV2D: 'https://m.media-amazon.com/images/I/717hzTkbV6L._AC_SL1500_.jpg', // BlendJet 2 Portable Blender, 16oz, USB-C Rechargeable
  B012T634SM: 'https://m.media-amazon.com/images/I/61w2Tj7r0BL._AC_SL1500_.jpg', // magic bullet Personal Blender, 22 oz Cup, 250 Watt, MBR-1101
  B07P18SB8K: 'https://m.media-amazon.com/images/I/71J+Mv115IL._AC_SL1500_.jpg', // Aucma Stand Mixer, 6.5-QT 660W 6-Speed Tilt-Head
  B0C37J6WN6: 'https://m.media-amazon.com/images/I/71JJKUXrlML._AC_SL1500_.jpg', // ZACME 7.4QT Household Stand Mixer 800W
  B000P9CWNY: 'https://m.media-amazon.com/images/I/714nBEMOx2L._AC_SL1500_.jpg', // KitchenAid Pro 600 Series 6-Quart Bowl-Lift Stand Mixer KP26M1X
  B07S98411N: '/img/wp/60802a3e4b-81-hcygdo1l-ac-sx679.jpg', // Ninja CE251 12-Cup Programmable Coffee Brewer (local copy)
  B079D9B82W: 'https://m.media-amazon.com/images/I/613I7Ryq27L._AC_SL1500_.jpg', // OXO Good Grips 11 lb Food Scale with Pull-Out Display
  B0007GAWRS: 'https://m.media-amazon.com/images/I/91qJshBauqL._AC_SL1500_.jpg', // Escali Primo P115 Digital Food Scale
  B0113UZJE2: 'https://m.media-amazon.com/images/I/91YrLTBnMcL._AC_SL1500_.jpg', // Etekcity EK6015 Food Kitchen Scale
  B09QFWXSD8: 'https://m.media-amazon.com/images/I/81aBZ+-a9yL._AC_SL1500_.jpg', // Greater Goods 22 lb Food Scale
  B08CD1M7DT: 'https://m.media-amazon.com/images/I/711H4a2GRJL._AC_SL1500_.jpg', // Etekcity Nutrition Smart Scale ESN90
  B01DI9KGWQ: 'https://m.media-amazon.com/images/I/71ALuytELEL._AC_SL1500_.jpg', // OXO Good Grips 8-Piece Measuring Cups and Spoons
  B06W5FQJQX: 'https://m.media-amazon.com/images/I/71kkIobwoeL._AC_SL1500_.jpg', // KPKitchen 16-Piece Measuring Set
  B00M2J7PCI: 'https://m.media-amazon.com/images/I/71ygLu2o0OL._AC_SL1500_.jpg', // Pyrex 3-Piece Glass Measuring Cups
  B07T45JR55: 'https://m.media-amazon.com/images/I/81nt8-W-IZL._AC_SL1500_.jpg', // Spring Chef Magnetic Measuring Spoons
  B00L9X6M6I: 'https://m.media-amazon.com/images/I/61LW7pQZMUL._AC_SL1500_.jpg', // OXO Good Grips Butter Dish
  B001KAELCW: 'https://m.media-amazon.com/images/I/61-eHZaOUaL._AC_SL1500_.jpg', // Butter Bell Original Crock
  B007JF8ULA: 'https://m.media-amazon.com/images/I/611kZj5sSqL._AC_SL1500_.jpg', // Le Creuset Stoneware Butter Crock
  B01MRHR860: 'https://m.media-amazon.com/images/I/51E1AGcz+YL._AC_SL1500_.jpg', // OXO Wide Butter and Cream Cheese Dish
  B073WR4W91: 'https://m.media-amazon.com/images/I/61-7y9THMGL._AC_SL1500_.jpg', // Sweese Porcelain Butter Keeper
  B01N5UPTZS: 'https://m.media-amazon.com/images/I/718ih5tMKnL._AC_SL1500_.jpg', // Breville Smart Oven Air Fryer Pro
  B08BXX69K4: 'https://m.media-amazon.com/images/I/81Mhmz7WZmL._AC_SL1500_.jpg', // Ninja Foodi XL Pro Air Fry Oven DT201
  B09HSWBTN4: 'https://m.media-amazon.com/images/I/81Ogw0m4mHL._AC_SL1500_.jpg', // Cuisinart TOA-70 Air Fryer Toaster Oven
  B07SCGY2H6: 'https://m.media-amazon.com/images/I/81iQGSa1M4L._AC_SL1500_.jpg', // Ninja SP101 Flip Air Fry Oven
  B08YS2ZZ97: 'https://m.media-amazon.com/images/I/61iHy9-sYmL._AC_SL1500_.jpg', // Instant Vortex Mini 2 Qt
  B09NZQ7X1Q: 'https://m.media-amazon.com/images/I/71WsBzz7exL._AC_SL1500_.jpg', // Chefman TurboFry 2 Qt
  B0B15Q3HCQ: 'https://m.media-amazon.com/images/I/61FrvAw250L._AC_SL1500_.jpg', // Ninja Foodi DZ550 10 Qt
  B089TQWJKK: 'https://m.media-amazon.com/images/I/719pq1kY8VL._AC_SL1500_.jpg', // Ninja Foodi DZ201 8 Qt
  B0BB28R1FF: 'https://m.media-amazon.com/images/I/81d5snPtvFL._AC_SL1500_.jpg', // Katbite Round Air Fryer Liners
  B094D7XWR3: 'https://m.media-amazon.com/images/I/61WMQZ1fRoL._AC_SL1500_.jpg', // Katbite Square Air Fryer Liners
  B0B49MRM5M: 'https://m.media-amazon.com/images/I/61bZX+xGxyL._AC_SL1500_.jpg', // Armrouns Silicone Air Fryer Liners
  B096KHZS2W: 'https://m.media-amazon.com/images/I/71ABqRUVdfL._AC_SL1500_.jpg', // Perforated Silicone Air Fryer Mats
  B0DK7C1B6Q: 'https://m.media-amazon.com/images/I/71BOgEnOrxL._AC_SL1500_.jpg', // Air Fryer Oven Liners Ninja SP101 Cuisinart TOA-70
  B00F2QFX5O: 'https://m.media-amazon.com/images/I/71g1KTEkNDL._AC_SL1500_.jpg', // GE JVM3160RFSS Over-the-Range Microwave
  B0BZ3JNVVQ: 'https://m.media-amazon.com/images/I/715Hm3rKD4L._AC_SL1500_.jpg', // Midea 1.7 Cu Ft Over-the-Range Microwave
  B0877RL5CG: 'https://m.media-amazon.com/images/I/71JraMSiljL._AC_SL1500_.jpg', // Galanz SpeedWave OTR Convection Microwave
  B08QYSDJ59: 'https://m.media-amazon.com/images/I/614LMiNcoWL._AC_SL1500_.jpg', // Galanz GLOMJA17S2B-10 OTR Microwave
  B08G4Q5196: 'https://m.media-amazon.com/images/I/71P5SH4WPWL._AC_SL1500_.jpg', // Toshiba ML2-EC10SA Air Fryer Combo
  B085SV35MT: 'https://m.media-amazon.com/images/I/61B+-+rvUzL._AC_SL1500_.jpg', // Panasonic HomeChef NN-CD87KS
  B089WBK1S8: 'https://m.media-amazon.com/images/I/81ALJWGo+xL._AC_SL1500_.jpg', // Toshiba ML-EC42P 4-in-1
  B08LGPJBJT: 'https://m.media-amazon.com/images/I/71bH6D8eJGL._AC_SL1500_.jpg', // Cuisinart AMW-60
  B016ULWZ0A: 'https://m.media-amazon.com/images/I/71DHokvelJL._AC_SL1500_.jpg', // Pyrex Simply Store Glass Containers
  B08B7MYPKS: 'https://m.media-amazon.com/images/I/81pEEWhCaiL._AC_SL1500_.jpg', // Rubbermaid Brilliance Glass
  B07X5YFC8J: 'https://m.media-amazon.com/images/I/71lA9qBcRlL._AC_SL1500_.jpg', // Rubbermaid Brilliance Plastic 1.3 Cup
  B07GTC4NCV: 'https://m.media-amazon.com/images/I/71XMdFy300L._AC_SL1500_.jpg', // Tovolo Collapsible Microwave Cover
  B005GQXSDY: 'https://m.media-amazon.com/images/I/61R5YTMtBtL._AC_SL1500_.jpg', // Staub 5.5 Qt Round Cocotte
  B0GV54RV18: 'https://m.media-amazon.com/images/I/51FNc1n0H5L._AC_SL1500_.jpg', // Lodge Essential Enamel Dutch Oven 6 Qt
  B073Q9K2H3: 'https://m.media-amazon.com/images/I/61dodZu9SpL._AC_SL1500_.jpg', // Amazon Basics Enameled Dutch Oven 6 Qt
  B00063RWYI: 'https://m.media-amazon.com/images/I/71ymbUO+TyL._AC_SL1500_.jpg', // Lodge Cast Iron Dutch Oven 5 Qt
  B097F4QKVY: 'https://m.media-amazon.com/images/I/61T3OnQfLQL._AC_SL1500_.jpg', // Crock-Pot 7 Qt Programmable
  B00EZI26GO: 'https://m.media-amazon.com/images/I/71nMXO0VJAL._AC_SL1500_.jpg', // Hamilton Beach Set and Forget 6 Qt
  B0196B3OJ2: 'https://m.media-amazon.com/images/I/919k05Yj77L._AC_SL1500_.jpg', // Crock-Pot 8 Qt Manual SCV800-S
  B00FLYWNYQ: 'https://m.media-amazon.com/images/I/71Z401LjFFL._AC_SL1500_.jpg', // Instant Pot Duo 6 Qt
  B0076NOGPY: 'https://m.media-amazon.com/images/I/91Btkn2snCL._AC_SL1500_.jpg', // Le Creuset Signature Round Dutch Oven 5.5 Qt
  B0B6H9JF8N: 'https://m.media-amazon.com/images/I/81wYtiwrTAL._AC_SL1500_.jpg', // Reynolds Kitchens Slow Cooker Liners Regular
  B09QQPPN4P: 'https://m.media-amazon.com/images/I/61DnQecvLFL._AC_SL1500_.jpg', // Ankarsrum Original Stand Mixer AKM6230
};
