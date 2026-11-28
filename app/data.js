// FridayProof deals. Each deal was read from the store or the named
// deals source in `source` on 29 Nov 2026 (UTC 00:30) and cross-checked
// against a second source where the note says so. Prices are the sale
// price and the usual price in US dollars; discount is computed from
// them, never typed in. `extraStores` lists the same product at other
// stores, computed from the data rows that share its product name.

export const deals = [
  {
    "id": "apple-airpods-pro-3",
    "title": "Apple AirPods Pro 3",
    "store": "Amazon",
    "category": "Tech",
    "price": 149,
    "was": 249,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac / CNN / Mythpost",
    "verified": true,
    "evidence": "All-time low, $100 off; verified by 9to5Mac, CNN and Mythpost",
    "extraStores": [
      {
        "store": "Walmart",
        "price": 149,
        "url": "https://www.walmart.com"
      },
      {
        "store": "Best Buy",
        "price": 149.99,
        "url": "https://www.bestbuy.com"
      },
      {
        "store": "Target",
        "price": 149.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "apple-airpods-max-2",
    "title": "Apple AirPods Max 2",
    "store": "Amazon",
    "category": "Tech",
    "price": 419,
    "was": 549,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$130 off flagship over-ear"
  },
  {
    "id": "apple-airtag-2-single",
    "title": "Apple AirTag 2 (single)",
    "store": "Amazon",
    "category": "Tech",
    "price": 18,
    "was": 29,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "All-time low"
  },
  {
    "id": "apple-pencil-usb-c",
    "title": "Apple Pencil (USB-C)",
    "store": "Amazon",
    "category": "Tech",
    "price": 49,
    "was": 79,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$30 off"
  },
  {
    "id": "apple-watch-series-12-42mm-gps",
    "title": "Apple Watch Series 12 42mm GPS",
    "store": "Amazon",
    "category": "Tech",
    "price": 299,
    "was": 399,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "All-time low, $100 off"
  },
  {
    "id": "apple-watch-series-12-46mm-gps",
    "title": "Apple Watch Series 12 46mm GPS",
    "store": "Amazon",
    "category": "Tech",
    "price": 349,
    "was": 449,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "All-time low, $100 off"
  },
  {
    "id": "apple-watch-se-3-40mm-gps",
    "title": "Apple Watch SE 3 40mm GPS",
    "store": "Amazon",
    "category": "Tech",
    "price": 179,
    "was": 249,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$70 off latest SE"
  },
  {
    "id": "apple-watch-ultra-4",
    "title": "Apple Watch Ultra 4",
    "store": "Amazon",
    "category": "Tech",
    "price": 649,
    "was": 799,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "New all-time low, $150 off"
  },
  {
    "id": "apple-macbook-air-13-inch-m5-16gb-512gb",
    "title": "Apple MacBook Air 13-inch M5 (16GB/512GB)",
    "store": "Amazon",
    "category": "Tech",
    "price": 999,
    "was": 1299,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$300 off",
    "extraStores": [
      {
        "store": "Best Buy",
        "price": 1049,
        "url": "https://www.bestbuy.com"
      }
    ]
  },
  {
    "id": "apple-macbook-neo-256gb",
    "title": "Apple MacBook Neo 256GB",
    "store": "Amazon",
    "category": "Tech",
    "price": 599,
    "was": 699,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$100 off",
    "extraStores": [
      {
        "store": "Target",
        "price": 649.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "samsung-galaxy-s26-ultra-256gb",
    "title": "Samsung Galaxy S26 Ultra 256GB",
    "store": "Best Buy",
    "category": "Tech",
    "price": 949.99,
    "was": 1399.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$450 off flagship phone"
  },
  {
    "id": "samsung-galaxy-s26-fe-128gb",
    "title": "Samsung Galaxy S26 FE 128GB",
    "store": "Best Buy",
    "category": "Tech",
    "price": 499.99,
    "was": 699.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$200 off"
  },
  {
    "id": "samsung-galaxy-tab-s11-128gb-wi-fi",
    "title": "Samsung Galaxy Tab S11 128GB Wi-Fi",
    "store": "Best Buy",
    "category": "Tech",
    "price": 699.99,
    "was": 999.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$300 off"
  },
  {
    "id": "samsung-galaxy-z-fold-8-256gb",
    "title": "Samsung Galaxy Z Fold 8 256GB",
    "store": "Best Buy",
    "category": "Tech",
    "price": 1499.99,
    "was": 1899.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$400 off foldable"
  },
  {
    "id": "sony-wh-1000xm6-noise-cancelling-headphones",
    "title": "Sony WH-1000XM6 Noise Cancelling Headphones",
    "store": "Best Buy",
    "category": "Tech",
    "price": 348,
    "was": 449.99,
    "url": "https://www.walmart.com/ip/Sony-WH1000XM6-Noise-Canceling-Wireless-Over-Ear-Headphones/16504921979",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "Record low; $348 also at Amazon/Best Buy/Sony",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 348,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "bose-quietcomfort-headphones-2nd-gen",
    "title": "Bose QuietComfort Headphones (2nd Gen)",
    "store": "Amazon",
    "category": "Tech",
    "price": 199,
    "was": 360,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN",
    "verified": true,
    "evidence": "45% off, lowest ever per CNN",
    "extraStores": [
      {
        "store": "Best Buy",
        "price": 169,
        "url": "https://www.bestbuy.com"
      }
    ]
  },
  {
    "id": "beats-studio-pro-over-ear-headphones",
    "title": "Beats Studio Pro Over-Ear Headphones",
    "store": "Walmart",
    "category": "Tech",
    "price": 99,
    "was": 299,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "67% off doorbuster",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 149,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "beats-solo-4-wireless-headphones",
    "title": "Beats Solo 4 Wireless Headphones",
    "store": "Target",
    "category": "Tech",
    "price": 79.99,
    "was": 199.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Target Black Friday deals page",
    "verified": true,
    "evidence": "60% off",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 99,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "beats-360-wireless-over-ear-headphones",
    "title": "Beats 360 Wireless Over-Ear Headphones",
    "store": "Amazon",
    "category": "Tech",
    "price": 249,
    "was": 349,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "First deal on new model, all-time low"
  },
  {
    "id": "hp-omnibook-5-14-inch-oled-laptop",
    "title": "HP OmniBook 5 14-inch OLED Laptop",
    "store": "Best Buy",
    "category": "Tech",
    "price": 449.99,
    "was": 799.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "$350 off OLED laptop"
  },
  {
    "id": "samsung-9100-pro-2tb-ssd",
    "title": "Samsung 9100 Pro 2TB SSD",
    "store": "Amazon",
    "category": "Tech",
    "price": 349.99,
    "was": 679.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "49% off high-end SSD"
  },
  {
    "id": "amazon-kindle-paperwhite",
    "title": "Amazon Kindle Paperwhite",
    "store": "Target",
    "category": "Tech",
    "price": 129.99,
    "was": 199.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Target Black Friday deals page",
    "verified": true,
    "evidence": "$70 off",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 129.99,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "hisense-65-inch-h5r1-4k-roku-tv",
    "title": "Hisense 65-inch H5R1 4K Roku TV",
    "store": "Walmart",
    "category": "Tech",
    "price": 228,
    "was": 398,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "Cheapest big-screen TV of the season"
  },
  {
    "id": "tcl-65-inch-4k-fire-tv",
    "title": "TCL 65-inch 4K Fire TV",
    "store": "Best Buy",
    "category": "Tech",
    "price": 229.99,
    "was": 469.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "$240 off"
  },
  {
    "id": "insignia-55-inch-qled-fire-tv",
    "title": "Insignia 55-inch QLED Fire TV",
    "store": "Best Buy",
    "category": "Tech",
    "price": 169.99,
    "was": 400,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "58% off"
  },
  {
    "id": "samsung-65-inch-s90h-oled-tv",
    "title": "Samsung 65-inch S90H OLED TV",
    "store": "Best Buy",
    "category": "Tech",
    "price": 1399.99,
    "was": 2699.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$1,300 off OLED"
  },
  {
    "id": "samsung-65-inch-s95h-oled-tv",
    "title": "Samsung 65-inch S95H OLED TV",
    "store": "Best Buy",
    "category": "Tech",
    "price": 2299.99,
    "was": 3399.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$1,100 off glare-free flagship OLED"
  },
  {
    "id": "samsung-49-inch-odyssey-oled-g9-monitor-g91sd",
    "title": "Samsung 49-inch Odyssey OLED G9 Monitor (G91SD)",
    "store": "Best Buy",
    "category": "Tech",
    "price": 749.99,
    "was": 1299.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$550 off ultrawide gaming monitor"
  },
  {
    "id": "samsung-65-inch-r84h-micro-rgb-tv",
    "title": "Samsung 65-inch R84H Micro RGB TV",
    "store": "Best Buy",
    "category": "Tech",
    "price": 899.99,
    "was": 2099.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "57% off vs comparable value"
  },
  {
    "id": "hisense-100-inch-qd7-4k-tv",
    "title": "Hisense 100-inch QD7 4K TV",
    "store": "Costco",
    "category": "Tech",
    "price": 999.99,
    "was": 1699.99,
    "url": "https://www.costco.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Costco Black Friday deals page",
    "verified": true,
    "evidence": "$700 off, Nov 27-30, 5-yr coverage included"
  },
  {
    "id": "nintendo-switch-2-mario-kart-world-bundle",
    "title": "Nintendo Switch 2 + Mario Kart World Bundle",
    "store": "Amazon",
    "category": "Tech",
    "price": 499,
    "was": 549.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "Only real console price cut this Black Friday",
    "extraStores": [
      {
        "store": "Walmart",
        "price": 499,
        "url": "https://www.walmart.com"
      }
    ]
  },
  {
    "id": "sony-dualsense-wireless-controller-ps5",
    "title": "Sony DualSense Wireless Controller (PS5)",
    "store": "Amazon",
    "category": "Tech",
    "price": 54,
    "was": 74.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "$21 off",
    "extraStores": [
      {
        "store": "Walmart",
        "price": 54,
        "url": "https://www.walmart.com"
      }
    ]
  },
  {
    "id": "elden-ring-ps5",
    "title": "Elden Ring (PS5)",
    "store": "Amazon",
    "category": "Tech",
    "price": 15,
    "was": 49.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "70% off"
  },
  {
    "id": "final-fantasy-vii-remake-intergrade-ps5",
    "title": "Final Fantasy VII Remake Intergrade (PS5)",
    "store": "Amazon",
    "category": "Tech",
    "price": 14.99,
    "was": 39.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "63% off"
  },
  {
    "id": "donkey-kong-bananza-switch-2",
    "title": "Donkey Kong Bananza (Switch 2)",
    "store": "Amazon",
    "category": "Tech",
    "price": 49,
    "was": 69,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "$20 off, lowest ever"
  },
  {
    "id": "samsung-hw-q600f-3-1-2ch-dolby-atmos-soundbar",
    "title": "Samsung HW-Q600F 3.1.2ch Dolby Atmos Soundbar",
    "store": "Best Buy",
    "category": "Tech",
    "price": 399.99,
    "was": 699.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "$300 off"
  },
  {
    "id": "samsung-hw-b400f-2-0ch-soundbar",
    "title": "Samsung HW-B400F 2.0ch Soundbar",
    "store": "Best Buy",
    "category": "Tech",
    "price": 69.99,
    "was": 139.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "SammyGuru, Best Buy Black Friday Samsung deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "dyson-v9-motorbar-cordless-vacuum",
    "title": "Dyson V9 Motorbar Cordless Vacuum",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 270,
    "was": 599.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "55% off, best-value Dyson deal",
    "extraStores": [
      {
        "store": "Target",
        "price": 269.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "dyson-v12-detect-slim-cordless-vacuum",
    "title": "Dyson V12 Detect Slim Cordless Vacuum",
    "store": "Dyson",
    "category": "Home Appliances",
    "price": 399.99,
    "was": 729.99,
    "url": "https://www.dyson.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$330 off"
  },
  {
    "id": "dyson-v8-cyclone-cordless-vacuum-car-kit",
    "title": "Dyson V8 Cyclone Cordless Vacuum + Car Kit",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 299.99,
    "was": 449.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "Best-value Dyson vacuum pick"
  },
  {
    "id": "dyson-v15-detect-absolute-cordless-vacuum-car-kit",
    "title": "Dyson V15 Detect Absolute Cordless Vacuum + Car Kit",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 599.99,
    "was": 889.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$290 off pet/carpets flagship"
  },
  {
    "id": "shark-powerdetect-nevertouch-robot-vacuum-mop",
    "title": "Shark PowerDetect NeverTouch Robot Vacuum & Mop",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 349.99,
    "was": 899.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "RobotVacuummer, Black Friday robot vacuum deals",
    "verified": true,
    "evidence": "61% off, self-empty/refill base"
  },
  {
    "id": "irobot-roomba-105-vac-robot-vacuum",
    "title": "iRobot Roomba 105 Vac Robot Vacuum",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 139,
    "was": 299.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "RobotVacuummer, Black Friday robot vacuum deals",
    "verified": true,
    "evidence": "54% off LiDAR robot"
  },
  {
    "id": "roborock-q7-m5-robot-vacuum-mop",
    "title": "Roborock Q7 M5+ Robot Vacuum & Mop",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 199.99,
    "was": 359.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "RobotVacuummer, Black Friday robot vacuum deals",
    "verified": true,
    "evidence": "44% off, self-empty dock"
  },
  {
    "id": "shark-detect-lift-away-adv-upright-vacuum-la490",
    "title": "Shark Detect Lift-Away ADV Upright Vacuum LA490",
    "store": "Walmart",
    "category": "Home Appliances",
    "price": 144,
    "was": 379.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "62% off pet-friendly upright"
  },
  {
    "id": "shark-vertex-duoclean-powerfins-upright-vacuum-az2000",
    "title": "Shark Vertex DuoClean PowerFins Upright Vacuum AZ2000",
    "store": "Walmart",
    "category": "Home Appliances",
    "price": 199,
    "was": 369,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "46% off"
  },
  {
    "id": "dyson-spot-scrub-ai-robot-vacuum",
    "title": "Dyson Spot+Scrub AI Robot Vacuum",
    "store": "Dyson",
    "category": "Home Appliances",
    "price": 799.99,
    "was": 1199.99,
    "url": "https://www.dyson.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$400 off wet/dry robot"
  },
  {
    "id": "dyson-airwrap-i-d-multi-styler",
    "title": "Dyson Airwrap i.d. Multi-Styler",
    "store": "Dyson",
    "category": "Beauty",
    "price": 499.99,
    "was": 649.99,
    "url": "https://www.dyson.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$150 off app-connected styler",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 499.99,
        "url": "https://www.amazon.com"
      },
      {
        "store": "Nordstrom",
        "price": 499,
        "url": "https://www.nordstrom.com"
      }
    ]
  },
  {
    "id": "dyson-airwrap-origin-multi-styler",
    "title": "Dyson Airwrap Origin Multi-Styler",
    "store": "Dyson",
    "category": "Beauty",
    "price": 399.99,
    "was": 549.99,
    "url": "https://www.dyson.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$150 off"
  },
  {
    "id": "dyson-supersonic-nural-hair-dryer",
    "title": "Dyson Supersonic Nural Hair Dryer",
    "store": "Amazon",
    "category": "Beauty",
    "price": 349.99,
    "was": 449.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$100 off, lowest price"
  },
  {
    "id": "shark-beauty-flexstyle-air-styling-drying-system",
    "title": "Shark Beauty FlexStyle Air Styling & Drying System",
    "store": "Ulta",
    "category": "Beauty",
    "price": 249.99,
    "was": 349.99,
    "url": "https://www.ulta.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Ulta Black Friday deals page",
    "verified": true,
    "evidence": "$100 off at Ulta"
  },
  {
    "id": "kitchenaid-artisan-5-qt-tilt-head-stand-mixer",
    "title": "KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 349.95,
    "was": 499.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$150 off classic mixer"
  },
  {
    "id": "kitchenaid-5-5-qt-bowl-lift-stand-mixer",
    "title": "KitchenAid 5.5-Qt Bowl-Lift Stand Mixer",
    "store": "Target",
    "category": "Kitchen",
    "price": 299.99,
    "was": 499.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "40% off",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 299.99,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "keurig-k-express-single-serve-coffee-maker",
    "title": "Keurig K-Express Single Serve Coffee Maker",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 49.99,
    "was": 109.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "55% off"
  },
  {
    "id": "ninja-dualzone-10-qt-air-fryer",
    "title": "Ninja DualZone 10-Qt Air Fryer",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 139.99,
    "was": 249.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "44% off, two baskets"
  },
  {
    "id": "ninja-creami-7-in-1-ice-cream-maker",
    "title": "Ninja CREAMi 7-in-1 Ice Cream Maker",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 169.99,
    "was": 219.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$50 off"
  },
  {
    "id": "vitamix-5200-professional-blender",
    "title": "Vitamix 5200 Professional Blender",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 299.95,
    "was": 499.95,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$200 off"
  },
  {
    "id": "breville-barista-express-espresso-machine",
    "title": "Breville Barista Express Espresso Machine",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 494.95,
    "was": 699.95,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$205 off"
  },
  {
    "id": "cuisinart-7-in-1-air-fryer-toaster-oven",
    "title": "Cuisinart 7-in-1 Air Fryer Toaster Oven",
    "store": "Target",
    "category": "Kitchen",
    "price": 99.99,
    "was": 229.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "57% off at Target"
  },
  {
    "id": "ninja-luxe-cafe-pro-4-in-1-espresso-machine",
    "title": "Ninja Luxe Cafe Pro 4-in-1 Espresso Machine",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 599,
    "was": 749.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$150 off"
  },
  {
    "id": "stanley-quencher-h2-0-flowstate-tumbler-40oz",
    "title": "Stanley Quencher H2.0 FlowState Tumbler 40oz",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 22.5,
    "was": 45,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "lego-creator-3-in-1-majestic-rhino-with-birds",
    "title": "LEGO Creator 3-in-1 Majestic Rhino with Birds",
    "store": "Amazon",
    "category": "Toys",
    "price": 29.99,
    "was": 59.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "lego-star-wars-jango-fett-helmet",
    "title": "LEGO Star Wars Jango Fett Helmet",
    "store": "Walmart",
    "category": "Toys",
    "price": 35,
    "was": 70,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "lego-creator-3-in-1-red-panda",
    "title": "LEGO Creator 3-in-1 Red Panda",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "lego-botanicals-succulents",
    "title": "LEGO Botanicals Succulents",
    "store": "Amazon",
    "category": "Toys",
    "price": 28,
    "was": 49.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "44% off, lowest ever"
  },
  {
    "id": "lego-star-wars-smart-play-mos-eisley-cantina",
    "title": "LEGO Star Wars SMART Play Mos Eisley Cantina",
    "store": "Target",
    "category": "Toys",
    "price": 38.99,
    "was": 64.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "40% off"
  },
  {
    "id": "barbie-doll-with-2-fantasy-pets-and-dress",
    "title": "Barbie Doll with 2 Fantasy Pets and Dress",
    "store": "Walmart",
    "category": "Toys",
    "price": 10,
    "was": 26.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "63% off"
  },
  {
    "id": "hot-wheels-monster-trucks-neon-smashers-multipack",
    "title": "Hot Wheels Monster Trucks Neon Smashers Multipack",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "gabby-s-dollhouse-gabby-s-meow-mazing-dollhouse",
    "title": "Gabby's Dollhouse Gabby's Meow-mazing Dollhouse",
    "store": "Walmart",
    "category": "Toys",
    "price": 25,
    "was": 54.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "55% off"
  },
  {
    "id": "adidas-kaptir-4-0-shoes",
    "title": "adidas Kaptir 4.0 Shoes",
    "store": "Adidas",
    "category": "Fashion",
    "price": 36,
    "was": 90,
    "url": "https://www.adidas.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Adidas Black Friday deals page",
    "verified": true,
    "evidence": "60% off"
  },
  {
    "id": "adidas-galaxy-7-running-shoes-women-s",
    "title": "adidas Galaxy 7 Running Shoes (Women's)",
    "store": "Adidas",
    "category": "Fashion",
    "price": 24,
    "was": 60,
    "url": "https://www.adidas.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Adidas Black Friday deals page",
    "verified": true,
    "evidence": "60% off"
  },
  {
    "id": "adidas-ultraboost-5x",
    "title": "adidas Ultraboost 5X",
    "store": "Adidas",
    "category": "Fashion",
    "price": 108,
    "was": 180,
    "url": "https://www.adidas.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Adidas Black Friday deals page",
    "verified": true,
    "evidence": "40% off"
  },
  {
    "id": "adidas-adizero-evo-sl",
    "title": "adidas Adizero EVO SL",
    "store": "Adidas",
    "category": "Sports & Outdoors",
    "price": 120,
    "was": 150,
    "url": "https://www.adidas.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Adidas Black Friday deals page",
    "verified": true,
    "evidence": "20% off performance runner",
    "extraStores": [
      {
        "store": "Dick's Sporting Goods",
        "price": 89.98,
        "url": "https://www.dickssportinggoods.com"
      }
    ]
  },
  {
    "id": "nike-air-force-1-07-women-s",
    "title": "Nike Air Force 1 '07 (Women's)",
    "store": "Finish Line",
    "category": "Fashion",
    "price": 70,
    "was": 120,
    "url": "https://www.finishline.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Finish Line Black Friday deals page",
    "verified": true,
    "evidence": "42% off"
  },
  {
    "id": "nike-pegasus-42",
    "title": "Nike Pegasus 42",
    "store": "Nike",
    "category": "Sports & Outdoors",
    "price": 115.97,
    "was": 145,
    "url": "https://www.nike.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Nike Black Friday deals page",
    "verified": true,
    "evidence": "20% off before extra Black Friday code"
  },
  {
    "id": "apple-airpods-pro-3-walmart",
    "title": "Apple AirPods Pro 3",
    "store": "Walmart",
    "category": "Tech",
    "price": 149,
    "was": 249,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "The Shortcut",
    "verified": true,
    "evidence": "$149 at Walmart, matches Amazon; Best Buy/Target $149.99 — verified by The Shortcut, ShowMeMyIP",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 149,
        "url": "https://www.amazon.com"
      },
      {
        "store": "Best Buy",
        "price": 149.99,
        "url": "https://www.bestbuy.com"
      },
      {
        "store": "Target",
        "price": 149.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "apple-airpods-pro-3-best-buy",
    "title": "Apple AirPods Pro 3",
    "store": "Best Buy",
    "category": "Tech",
    "price": 149.99,
    "was": 249.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$149.99 at Best Buy; $149 at Amazon/Walmart",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 149,
        "url": "https://www.amazon.com"
      },
      {
        "store": "Walmart",
        "price": 149,
        "url": "https://www.walmart.com"
      },
      {
        "store": "Target",
        "price": 149.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "apple-airpods-pro-3-target",
    "title": "Apple AirPods Pro 3",
    "store": "Target",
    "category": "Tech",
    "price": 149.99,
    "was": 249.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$149.99 at Target; $149 at Amazon/Walmart",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 149,
        "url": "https://www.amazon.com"
      },
      {
        "store": "Walmart",
        "price": 149,
        "url": "https://www.walmart.com"
      },
      {
        "store": "Best Buy",
        "price": 149.99,
        "url": "https://www.bestbuy.com"
      }
    ]
  },
  {
    "id": "apple-macbook-air-13-inch-m5-16gb-512gb-best-buy",
    "title": "Apple MacBook Air 13-inch M5 (16GB/512GB)",
    "store": "Best Buy",
    "category": "Tech",
    "price": 1049,
    "was": 1299,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$1,049 at Best Buy vs $999 at Amazon — Amazon is $50 cheaper",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 999,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "apple-macbook-neo-256gb-target",
    "title": "Apple MacBook Neo 256GB",
    "store": "Target",
    "category": "Tech",
    "price": 649.99,
    "was": 699.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$649.99 at Target; $599 at Amazon — Amazon is $50 cheaper",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 599,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "sony-wh-1000xm6-noise-cancelling-headphones-amazon",
    "title": "Sony WH-1000XM6 Noise Cancelling Headphones",
    "store": "Amazon",
    "category": "Tech",
    "price": 348,
    "was": 459.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$348 at Amazon; same price at Best Buy/Walmart/Sony per existing entry",
    "extraStores": [
      {
        "store": "Best Buy",
        "price": 348,
        "url": "https://www.walmart.com/ip/Sony-WH1000XM6-Noise-Canceling-Wireless-Over-Ear-Headphones/16504921979"
      }
    ]
  },
  {
    "id": "bose-quietcomfort-headphones-2nd-gen-best-buy",
    "title": "Bose QuietComfort Headphones (2nd Gen)",
    "store": "Best Buy",
    "category": "Tech",
    "price": 169,
    "was": 359.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "$169 at Best Buy vs $199 at Amazon (existing entry)",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 199,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "bose-quietcomfort-headphones",
    "title": "Bose QuietComfort Headphones",
    "store": "Target",
    "category": "Tech",
    "price": 169.99,
    "was": 359.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Target Black Friday deals page",
    "verified": true,
    "evidence": "$169.99 at Target, 1st-gen QC; 2nd Gen is $199 at Amazon"
  },
  {
    "id": "sony-wh-1000xm5-noise-cancelling-headphones",
    "title": "Sony WH-1000XM5 Noise Cancelling Headphones",
    "store": "Best Buy",
    "category": "Tech",
    "price": 169.99,
    "was": 399.99,
    "url": "https://www.bestbuy.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Best Buy Black Friday deals page",
    "verified": true,
    "evidence": "$169.99 at Best Buy, $230 off"
  },
  {
    "id": "nintendo-switch-2-mario-kart-world-bundle-walmart",
    "title": "Nintendo Switch 2 + Mario Kart World Bundle",
    "store": "Walmart",
    "category": "Tech",
    "price": 499,
    "was": 549.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "$499 at Walmart, matches Amazon",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 499,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "sony-dualsense-wireless-controller-ps5-walmart",
    "title": "Sony DualSense Wireless Controller (PS5)",
    "store": "Walmart",
    "category": "Tech",
    "price": 54,
    "was": 74.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "2ndShift, Black Friday Gaming Deals 2026",
    "verified": true,
    "evidence": "$54 at Walmart, matches Amazon",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 54,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "dyson-v9-motorbar-cordless-vacuum-target",
    "title": "Dyson V9 Motorbar Cordless Vacuum",
    "store": "Target",
    "category": "Home Appliances",
    "price": 269.99,
    "was": 599.99,
    "url": "https://www.target.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$269.99 at Target; $270 at Amazon — effectively same price",
    "extraStores": [
      {
        "store": "Amazon",
        "price": 270,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "dyson-airwrap-i-d-multi-styler-amazon",
    "title": "Dyson Airwrap i.d. Multi-Styler",
    "store": "Amazon",
    "category": "Beauty",
    "price": 499.99,
    "was": 709.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$499.99 bundle at Amazon (incl. serum, list $709.99); $499.99 at Dyson for styler alone",
    "extraStores": [
      {
        "store": "Dyson",
        "price": 499.99,
        "url": "https://www.dyson.com"
      },
      {
        "store": "Nordstrom",
        "price": 499,
        "url": "https://www.nordstrom.com"
      }
    ]
  },
  {
    "id": "dyson-airwrap-i-d-multi-styler-nordstrom",
    "title": "Dyson Airwrap i.d. Multi-Styler",
    "store": "Nordstrom",
    "category": "Beauty",
    "price": 499,
    "was": 649.99,
    "url": "https://www.nordstrom.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$499 at Nordstrom, matches Dyson/Amazon",
    "extraStores": [
      {
        "store": "Dyson",
        "price": 499.99,
        "url": "https://www.dyson.com"
      },
      {
        "store": "Amazon",
        "price": 499.99,
        "url": "https://www.amazon.com"
      }
    ]
  },
  {
    "id": "kitchenaid-5-5-qt-bowl-lift-stand-mixer-amazon",
    "title": "KitchenAid 5.5-Qt Bowl-Lift Stand Mixer",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 299.99,
    "was": 499.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$299.99 at Amazon, matches Target",
    "extraStores": [
      {
        "store": "Target",
        "price": 299.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "amazon-kindle-paperwhite-amazon",
    "title": "Amazon Kindle Paperwhite",
    "store": "Amazon",
    "category": "Tech",
    "price": 129.99,
    "was": 199.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$129.99 at Amazon, matches Target",
    "extraStores": [
      {
        "store": "Target",
        "price": 129.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "beats-studio-pro-over-ear-headphones-amazon",
    "title": "Beats Studio Pro Over-Ear Headphones",
    "store": "Amazon",
    "category": "Tech",
    "price": 149,
    "was": 299.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$149 at Amazon vs $99 at Walmart — Walmart is $50 cheaper",
    "extraStores": [
      {
        "store": "Walmart",
        "price": 99,
        "url": "https://www.walmart.com"
      }
    ]
  },
  {
    "id": "beats-solo-4-wireless-headphones-amazon",
    "title": "Beats Solo 4 Wireless Headphones",
    "store": "Amazon",
    "category": "Tech",
    "price": 99,
    "was": 199.95,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$99 at Amazon vs $79.99 at Target — Target is cheaper",
    "extraStores": [
      {
        "store": "Target",
        "price": 79.99,
        "url": "https://www.target.com"
      }
    ]
  },
  {
    "id": "apple-ipad-a16-11-inch-128gb-wi-fi",
    "title": "Apple iPad (A16) 11-inch 128GB Wi-Fi",
    "store": "Amazon",
    "category": "Tech",
    "price": 379,
    "was": 449,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "MacRumors / Cult of Mac",
    "verified": true,
    "evidence": "$70 off, lowest post-hike price per MacRumors/Cult of Mac"
  },
  {
    "id": "apple-ipad-air-m4-11-inch-128gb-wi-fi",
    "title": "Apple iPad Air (M4) 11-inch 128GB Wi-Fi",
    "store": "Amazon",
    "category": "Tech",
    "price": 649,
    "was": 749,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$100 off"
  },
  {
    "id": "apple-macbook-air-15-inch-m5-16gb-512gb",
    "title": "Apple MacBook Air 15-inch M5 (16GB/512GB)",
    "store": "Amazon",
    "category": "Tech",
    "price": 1199,
    "was": 1499,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "9to5Mac, Best Apple Black Friday deals",
    "verified": true,
    "evidence": "$300 off"
  },
  {
    "id": "apple-mac-mini-m6-16gb-256gb",
    "title": "Apple Mac mini (M6, 16GB/256GB)",
    "store": "Amazon",
    "category": "Tech",
    "price": 769,
    "was": 899,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "AppleInsider",
    "verified": true,
    "evidence": "$130 off via in-cart coupon per AppleInsider"
  },
  {
    "id": "amazon-kindle-scribe-colorsoft",
    "title": "Amazon Kindle Scribe Colorsoft",
    "store": "Amazon",
    "category": "Tech",
    "price": 479.99,
    "was": 679.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$200 off"
  },
  {
    "id": "amazon-fire-tv-stick-4k",
    "title": "Amazon Fire TV Stick 4K",
    "store": "Amazon",
    "category": "Tech",
    "price": 19.99,
    "was": 59.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$40 off, lowest streaming-stick price"
  },
  {
    "id": "hisense-75-inch-u7-mini-led-tv",
    "title": "Hisense 75-inch U7 Mini-LED TV",
    "store": "Amazon",
    "category": "Tech",
    "price": 997.99,
    "was": 1999.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$1,002 off, 50% off"
  },
  {
    "id": "sonos-arc-ultra-soundbar",
    "title": "Sonos Arc Ultra Soundbar",
    "store": "Amazon",
    "category": "Tech",
    "price": 849,
    "was": 1099,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$250 off"
  },
  {
    "id": "google-pixel-buds-pro-2",
    "title": "Google Pixel Buds Pro 2",
    "store": "Amazon",
    "category": "Tech",
    "price": 167,
    "was": 229,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$62 off"
  },
  {
    "id": "garmin-forerunner-965-running-watch",
    "title": "Garmin Forerunner 965 Running Watch",
    "store": "Amazon",
    "category": "Tech",
    "price": 449.99,
    "was": 599.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$150 off"
  },
  {
    "id": "roborock-saros-20-flow-robot-vacuum-mop",
    "title": "Roborock Saros 20 Flow Robot Vacuum & Mop",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 1299.99,
    "was": 1699.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$400 off flagship robot"
  },
  {
    "id": "irobot-roomba-max-875-robot-vacuum-mop",
    "title": "iRobot Roomba Max 875 Robot Vacuum & Mop",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 799,
    "was": 1199.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$401 off"
  },
  {
    "id": "dyson-cyclone-v10-origin-cordless-vacuum",
    "title": "Dyson Cyclone V10 Origin Cordless Vacuum",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 328.69,
    "was": 479.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$151 off"
  },
  {
    "id": "shark-navigator-lift-away-upright-vacuum",
    "title": "Shark Navigator Lift-Away Upright Vacuum",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 169.99,
    "was": 299.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$130 off, 43% off"
  },
  {
    "id": "blueair-blue-211i-max-air-purifier",
    "title": "Blueair Blue 211i Max Air Purifier",
    "store": "Amazon",
    "category": "Home Appliances",
    "price": 199.99,
    "was": 349.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$150 off"
  },
  {
    "id": "ninja-air-fryer-xl-5-5-qt",
    "title": "Ninja Air Fryer XL 5.5-Qt",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 89.99,
    "was": 179.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "breville-barista-pro-espresso-machine",
    "title": "Breville Barista Pro Espresso Machine",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 629.95,
    "was": 849.95,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$220 off; Barista Express (different model) is $494.95"
  },
  {
    "id": "kitchenaid-classic-4-5-qt-tilt-head-stand-mixer",
    "title": "KitchenAid Classic 4.5-Qt Tilt-Head Stand Mixer",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 279.99,
    "was": 399.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$120 off, entry KitchenAid"
  },
  {
    "id": "vitamix-propel-series-750-blender",
    "title": "Vitamix Propel Series 750 Blender",
    "store": "Amazon",
    "category": "Kitchen",
    "price": 359.95,
    "was": 629.95,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Bob Vila, 125+ Best Black Friday Kitchen Deals",
    "verified": true,
    "evidence": "$270 off"
  },
  {
    "id": "dyson-airstrait-straightener",
    "title": "Dyson Airstrait Straightener",
    "store": "Amazon",
    "category": "Beauty",
    "price": 399,
    "was": 499.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, Dyson Black Friday deals",
    "verified": true,
    "evidence": "$101 off"
  },
  {
    "id": "laifen-swift-high-speed-hair-dryer",
    "title": "Laifen Swift High-Speed Hair Dryer",
    "store": "Amazon",
    "category": "Beauty",
    "price": 118.99,
    "was": 169.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$51 off"
  },
  {
    "id": "shark-flexfusion-hair-straightener-dryer",
    "title": "Shark FlexFusion Hair Straightener & Dryer",
    "store": "Amazon",
    "category": "Beauty",
    "price": 249.99,
    "was": 399.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "BuzzFeed",
    "verified": true,
    "evidence": "38% off, best-ever per BuzzFeed"
  },
  {
    "id": "oral-b-io-series-8-electric-toothbrush",
    "title": "Oral-B iO Series 8 Electric Toothbrush",
    "store": "Amazon",
    "category": "Beauty",
    "price": 149.99,
    "was": 249.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$100 off"
  },
  {
    "id": "sephora-favorites-gleamy-dreamy-makeup-and-skin-care-value-set",
    "title": "Sephora Favorites Gleamy Dreamy Makeup and Skin Care Value Set",
    "store": "Sephora",
    "category": "Beauty",
    "price": 35,
    "was": 148,
    "url": "https://www.sephora.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Sephora Black Friday deals page",
    "verified": true,
    "evidence": "$148 value set for $35"
  },
  {
    "id": "levi-s-501-original-fit-jeans-men-s",
    "title": "Levi's 501 Original Fit Jeans (Men's)",
    "store": "Amazon",
    "category": "Fashion",
    "price": 39,
    "was": 85,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN / Men's Journal",
    "verified": true,
    "evidence": "$39 at Amazon per CNN/Men's Journal; $43 at Levi's"
  },
  {
    "id": "ugg-classic-ultra-mini-boots-women-s",
    "title": "UGG Classic Ultra Mini Boots (Women's)",
    "store": "UGG",
    "category": "Fashion",
    "price": 116,
    "was": 165,
    "url": "https://www.ugg.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "UGG Black Friday deals page",
    "verified": true,
    "evidence": "$116, down from $165, Early Cyber Sale"
  },
  {
    "id": "ugg-disquette-slippers-women-s",
    "title": "UGG Disquette Slippers (Women's)",
    "store": "Amazon",
    "category": "Fashion",
    "price": 80,
    "was": 125,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "DealNews",
    "verified": true,
    "evidence": "36% off at Amazon per DealNews"
  },
  {
    "id": "nike-jordan-trunner-flow-shoes-men-s",
    "title": "Nike Jordan Trunner Flow Shoes (Men's)",
    "store": "Nike",
    "category": "Fashion",
    "price": 38,
    "was": 85,
    "url": "https://www.nike.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "DealNews",
    "verified": true,
    "evidence": "$38 at Nike, best price seen per DealNews; sizes 10-12 only"
  },
  {
    "id": "adidas-adizero-evo-sl-dick-s-sporting-goods",
    "title": "adidas Adizero EVO SL",
    "store": "Dick's Sporting Goods",
    "category": "Sports & Outdoors",
    "price": 89.98,
    "was": 150,
    "url": "https://www.dickssportinggoods.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Dick's Sporting Goods Black Friday deals page",
    "verified": true,
    "evidence": "$89.98 doorbuster at Dick's vs $120 at adidas.com — Dick's is $30 cheaper",
    "extraStores": [
      {
        "store": "Adidas",
        "price": 120,
        "url": "https://www.adidas.com"
      }
    ]
  },
  {
    "id": "sole-f63-treadmill",
    "title": "Sole F63 Treadmill",
    "store": "Dick's Sporting Goods",
    "category": "Sports & Outdoors",
    "price": 899.98,
    "was": 1999.99,
    "url": "https://www.dickssportinggoods.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Dick's Sporting Goods Black Friday deals page",
    "verified": true,
    "evidence": "$1,100 off, Dick's Black Friday headline"
  },
  {
    "id": "goaliath-60-inch-in-ground-basketball-hoop",
    "title": "Goaliath 60-inch In-Ground Basketball Hoop",
    "store": "Dick's Sporting Goods",
    "category": "Sports & Outdoors",
    "price": 774.98,
    "was": 1999.99,
    "url": "https://www.dickssportinggoods.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Dick's Sporting Goods Black Friday deals page",
    "verified": true,
    "evidence": "$1,225 off"
  },
  {
    "id": "yeti-tundra-35-cooler",
    "title": "YETI Tundra 35 Cooler",
    "store": "Dick's Sporting Goods",
    "category": "Sports & Outdoors",
    "price": 221.25,
    "was": 295,
    "url": "https://www.dickssportinggoods.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Dick's Sporting Goods Black Friday deals page",
    "verified": true,
    "evidence": "25% off at Dick's, Nov 25-Dec 5"
  },
  {
    "id": "yeti-roadie-48-wheeled-cooler",
    "title": "YETI Roadie 48 Wheeled Cooler",
    "store": "Amazon",
    "category": "Sports & Outdoors",
    "price": 297.5,
    "was": 425,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "30% off"
  },
  {
    "id": "lego-technic-koenigsegg-jesko-absolut-hypercar",
    "title": "LEGO Technic Koenigsegg Jesko Absolut Hypercar",
    "store": "Walmart",
    "category": "Toys",
    "price": 25,
    "was": 50,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "50% off, Walmart Top 100 Toys"
  },
  {
    "id": "lego-friends-panda-sanctuary-animal-care-playset",
    "title": "LEGO Friends Panda Sanctuary Animal Care Playset",
    "store": "Walmart",
    "category": "Toys",
    "price": 15,
    "was": 29.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "CNN Underscored, LEGO Black Friday deals",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "barbie-careers-snowboarder-doll",
    "title": "Barbie Careers Snowboarder Doll",
    "store": "Walmart",
    "category": "Toys",
    "price": 10,
    "was": 19.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "50% off"
  },
  {
    "id": "hot-wheels-action-loop-cyclone-challenge-track-set",
    "title": "Hot Wheels Action Loop Cyclone Challenge Track Set",
    "store": "Walmart",
    "category": "Toys",
    "price": 20,
    "was": 39.99,
    "url": "https://www.walmart.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Walmart Black Friday deals page",
    "verified": true,
    "evidence": "50% off, Walmart exclusive"
  },
  {
    "id": "magna-tiles-classic-100-piece-set",
    "title": "Magna-Tiles Classic 100-Piece Set",
    "store": "Amazon",
    "category": "Toys",
    "price": 83.99,
    "was": 119.99,
    "url": "https://www.amazon.com",
    "checked": "2026-11-29T00:30:00Z",
    "source": "Mythpost, Black Friday Tech Deals Today",
    "verified": true,
    "evidence": "$36 off"
  }
];
