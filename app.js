// --- Mock Data ---
const mockData = [
    {
        id: 1,
        name: "Amul Taaza Toned Fresh Milk",
        qty: "500 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/104707_9-amul-taaza-fresh-toned-milk.jpg",
        tags: ["milk", "dairy", "amul", "taaza", "toned"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 27, time: 10 },
            { id: "zepto", name: "Zepto", price: 28, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 27, time: 12 }
        ]
    },
    {
        id: 2,
        name: "Harvest Gold White Bread",
        qty: "400 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/40019910_8-harvest-gold-white-bread.jpg",
        tags: ["bread", "harvest", "gold", "white", "bakery"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 40, time: 15 },
            { id: "zepto", name: "Zepto", price: 38, time: 9 },
            { id: "blinkit", name: "Blinkit", price: 40, time: 11 }
        ]
    },
    {
        id: 3,
        name: "Farm Fresh Brown Eggs",
        qty: "Pack of 6",
        image: "https://www.bigbasket.com/media/uploads/p/l/150502_6-fresho-farm-eggs-regular-medium-antibiotic-residue-free.jpg",
        tags: ["eggs", "brown", "poultry", "farm", "fresh"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 55, time: 12 },
            { id: "zepto", name: "Zepto", price: 60, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 52, time: 14 }
        ]
    },
    {
        id: 4,
        name: "Fresh Onion",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000148_30-fresho-onion.jpg",
        tags: ["onion", "vegetables", "fresh", "pyaaz"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 45, time: 15 },
            { id: "zepto", name: "Zepto", price: 42, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 48, time: 15 }
        ]
    },
    {
        id: 5,
        name: "Fresh Tomato",
        qty: "500 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000200_17-fresho-tomato-hybrid.jpg",
        tags: ["tomato", "vegetables", "fresh", "tamatar"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 30, time: 10 },
            { id: "zepto", name: "Zepto", price: 28, time: 14 },
            { id: "blinkit", name: "Blinkit", price: 25, time: 11 }
        ]
    },
    {
        id: 6,
        name: "Fresh Potato",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000159_27-fresho-potato.jpg",
        tags: ["potato", "aloo", "vegetables", "fresh"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 35, time: 12 },
            { id: "zepto", name: "Zepto", price: 32, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 38, time: 16 }
        ]
    },
    {
        id: 7,
        name: "Maggi 2-Minute Noodles",
        qty: "70 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/266109_15-maggi-2-minute-instant-noodles-masala.jpg",
        tags: ["maggi", "noodles", "instant", "snacks", "nestle"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 14, time: 8 },
            { id: "zepto", name: "Zepto", price: 14, time: 7 },
            { id: "blinkit", name: "Blinkit", price: 14, time: 9 }
        ]
    },
    {
        id: 8,
        name: "Coca-Cola Original Taste",
        qty: "750 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/251006_12-coca-cola-diet-coke.jpg",
        tags: ["coke", "cola", "coca", "beverages", "cold drink", "soda"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 40, time: 15 },
            { id: "zepto", name: "Zepto", price: 40, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 38, time: 12 }
        ]
    },
    {
        id: 9,
        name: "Lay's India's Magic Masala",
        qty: "50 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/294297_16-lays-potato-chips-magic-masala.jpg",
        tags: ["lays", "chips", "snacks", "masala", "potato"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 20, time: 12 },
            { id: "zepto", name: "Zepto", price: 20, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 20, time: 10 }
        ]
    },
    {
        id: 10,
        name: "Tata Salt Vacuum Evaporated",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/241600_5-tata-salt-iodized.jpg",
        tags: ["salt", "tata", "namak", "pantry"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 28, time: 15 },
            { id: "zepto", name: "Zepto", price: 26, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 28, time: 12 }
        ]
    },
    {
        id: 11,
        name: "Amul Butter Pasteurised",
        qty: "100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/104145_7-amul-butter-pasteurised.jpg",
        tags: ["butter", "amul", "dairy", "spread"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 60, time: 12 },
            { id: "zepto", name: "Zepto", price: 58, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 60, time: 14 }
        ]
    },
    {
        id: 12,
        name: "Britannia Good Day Cashew Cookies",
        qty: "600 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1204356_1-britannia-good-day-cashew-cookies.jpg",
        tags: ["biscuits", "cookies", "britannia", "good day", "cashew", "snacks"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 120, time: 15 },
            { id: "zepto", name: "Zepto", price: 110, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 115, time: 13 }
        ]
    },
    {
        id: 13,
        name: "Aashirvaad Whole Wheat Atta",
        qty: "5 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/126906_8-aashirvaad-atta-whole-wheat.jpg",
        tags: ["atta", "flour", "wheat", "aashirvaad", "pantry"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 240, time: 20 },
            { id: "zepto", name: "Zepto", price: 230, time: 18 },
            { id: "blinkit", name: "Blinkit", price: 235, time: 25 }
        ]
    },
    {
        id: 14,
        name: "Fortune Sunlite Refined Sunflower Oil",
        qty: "1 L",
        image: "https://www.bigbasket.com/media/uploads/p/l/240062_11-fortune-sunlite-refined-sunflower-oil.jpg",
        tags: ["oil", "sunflower", "fortune", "refined", "pantry"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 145, time: 14 },
            { id: "zepto", name: "Zepto", price: 140, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 142, time: 15 }
        ]
    },
    {
        id: 15,
        name: "Daawat Rozana Super Basmati Rice",
        qty: "5 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/40114002_4-daawat-brown-basmati-rice.jpg",
        tags: ["rice", "basmati", "daawat", "chawal", "pantry"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 395, time: 20 },
            { id: "zepto", name: "Zepto", price: 380, time: 18 },
            { id: "blinkit", name: "Blinkit", price: 390, time: 25 }
        ]
    },
    {
        id: 16,
        name: "Surf Excel Easy Wash Detergent Powder",
        qty: "1.5 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/1202577_2-surf-excel-easy-wash-detergent-powder.jpg",
        tags: ["detergent", "powder", "surf excel", "washing", "cleaning"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 195, time: 15 },
            { id: "zepto", name: "Zepto", price: 185, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 190, time: 16 }
        ]
    },
    {
        id: 17,
        name: "Dettol Original Liquid Handwash",
        qty: "750 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000216_10-dettol-liquid-handwash-original.jpg",
        tags: ["handwash", "dettol", "soap", "liquid", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 105, time: 12 },
            { id: "zepto", name: "Zepto", price: 99, time: 9 },
            { id: "blinkit", name: "Blinkit", price: 105, time: 11 }
        ]
    },
    {
        id: 18,
        name: "Colgate Strong Teeth Toothpaste",
        qty: "200 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/10002014_11-colgate-strong-teeth-anticavity-toothpaste-with-amino-shakti.jpg",
        tags: ["toothpaste", "colgate", "dental", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 110, time: 10 },
            { id: "zepto", name: "Zepto", price: 105, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 110, time: 12 }
        ]
    },
    {
        id: 19,
        name: "Dove Fresh Moisture Bathing Bar",
        qty: "3x100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1204099_1-dove-cream-beauty-bathing-bar.jpg",
        tags: ["soap", "dove", "bathing", "bar", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 160, time: 13 },
            { id: "zepto", name: "Zepto", price: 155, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 160, time: 14 }
        ]
    },
    {
        id: 20,
        name: "Kissan Fresh Tomato Ketchup",
        qty: "950 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/264426_7-kissan-fresh-tomato-ketchup.jpg",
        tags: ["ketchup", "sauce", "kissan", "tomato", "condiment"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 140, time: 14 },
            { id: "zepto", name: "Zepto", price: 135, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 138, time: 15 }
        ]
    },
    {
        id: 21,
        name: "Bru Instant Coffee",
        qty: "50 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/10001222_7-bru-instant-coffee.jpg",
        tags: ["coffee", "bru", "instant", "beverages"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 105, time: 10 },
            { id: "zepto", name: "Zepto", price: 100, time: 7 },
            { id: "blinkit", name: "Blinkit", price: 110, time: 9 }
        ]
    },
    {
        id: 22,
        name: "Brooke Bond Red Label Tea",
        qty: "500 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/240051_6-brooke-bond-red-label-tea.jpg",
        tags: ["tea", "chai", "red label", "brooke bond", "beverages"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 290, time: 16 },
            { id: "zepto", name: "Zepto", price: 275, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 285, time: 14 }
        ]
    },
    {
        id: 23,
        name: "Gowardhan Paneer",
        qty: "200 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/10002307_19-gowardhan-fresh-paneer.jpg",
        tags: ["paneer", "cheese", "dairy", "gowardhan"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 85, time: 10 },
            { id: "zepto", name: "Zepto", price: 80, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 85, time: 12 }
        ]
    },
    {
        id: 24,
        name: "Everest Coriander Powder",
        qty: "100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000728_10-everest-coriander-powder.jpg",
        tags: ["spices", "masala", "coriander", "dhaniya", "everest"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 35, time: 14 },
            { id: "zepto", name: "Zepto", price: 32, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 35, time: 13 }
        ]
    },
    {
        id: 25,
        name: "MDH Garam Masala",
        qty: "100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/214309_2-mdh-garam-masala.jpg",
        tags: ["spices", "masala", "garam masala", "mdh"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 85, time: 15 },
            { id: "zepto", name: "Zepto", price: 80, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 85, time: 12 }
        ]
    },
    {
        id: 26,
        name: "Groundnut Oil / Peanut Oil",
        qty: "1 L",
        image: "https://www.bigbasket.com/media/uploads/p/l/20001214_15-bb-royal-groundnutpeanut-oil-cold-pressed.jpg",
        tags: ["oil", "groundnut", "peanut", "cooking"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 180, time: 14 },
            { id: "zepto", name: "Zepto", price: 175, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 178, time: 12 }
        ]
    },
    {
        id: 27,
        name: "Sunflower Oil",
        qty: "1 L",
        image: "https://www.bigbasket.com/media/uploads/p/l/274145_14-fortune-sunlite-refined-sunflower-oil.jpg",
        tags: ["oil", "sunflower", "cooking", "refined"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 140, time: 15 },
            { id: "zepto", name: "Zepto", price: 135, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 138, time: 12 }
        ]
    },
    {
        id: 28,
        name: "Palm Oil",
        qty: "1 L",
        image: "https://www.bigbasket.com/media/uploads/p/l/30010991_4-ruchi-gold-refined-palmolein-oil.jpg",
        tags: ["oil", "palm", "cooking"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 110, time: 18 },
            { id: "zepto", name: "Zepto", price: 105, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 108, time: 15 }
        ]
    },
    {
        id: 29,
        name: "Coconut Oil",
        qty: "500 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/10001272_14-parachute-100-pure-coconut-oil.jpg",
        tags: ["oil", "coconut", "hair", "cooking"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 210, time: 10 },
            { id: "zepto", name: "Zepto", price: 200, time: 8 },
            { id: "blinkit", name: "Blinkit", price: 205, time: 12 }
        ]
    },
    {
        id: 30,
        name: "Kandi Pappu (Toor Dal)",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000406_17-bb-royal-toor-dal.jpg",
        tags: ["dal", "kandi pappu", "toor dal", "pulses", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 160, time: 15 },
            { id: "zepto", name: "Zepto", price: 155, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 158, time: 18 }
        ]
    },
    {
        id: 31,
        name: "Minapappu (Urad Dal)",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000424_17-bb-royal-urad-dal-split.jpg",
        tags: ["dal", "minapappu", "urad dal", "pulses", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 140, time: 14 },
            { id: "zepto", name: "Zepto", price: 135, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 138, time: 16 }
        ]
    },
    {
        id: 32,
        name: "Mysore Pappu (Masoor Dal)",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000431_18-bb-royal-masoor-dal.jpg",
        tags: ["dal", "mysore pappu", "masoor dal", "pulses", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 120, time: 16 },
            { id: "zepto", name: "Zepto", price: 115, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 118, time: 14 }
        ]
    },
    {
        id: 33,
        name: "Munge Ki Dal (Moong Dal)",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000412_17-bb-royal-moong-dal.jpg",
        tags: ["dal", "munge", "moong dal", "pulses", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 130, time: 13 },
            { id: "zepto", name: "Zepto", price: 125, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 128, time: 15 }
        ]
    },
    {
        id: 34,
        name: "Chana Dal",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000416_16-bb-royal-channa-dal.jpg",
        tags: ["dal", "chana", "pulses", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 95, time: 14 },
            { id: "zepto", name: "Zepto", price: 90, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 92, time: 13 }
        ]
    },
    {
        id: 35,
        name: "India Gate Basmati Rice",
        qty: "5 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000445_15-india-gate-basmati-rice-classic.jpg",
        tags: ["rice", "basmati", "india gate", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 450, time: 25 },
            { id: "zepto", name: "Zepto", price: 440, time: 20 },
            { id: "blinkit", name: "Blinkit", price: 445, time: 22 }
        ]
    },
    {
        id: 36,
        name: "Sona Masuri Rice",
        qty: "10 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000454_14-bb-royal-sona-masoori-raw-rice.jpg",
        tags: ["rice", "sona masuri", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 550, time: 30 },
            { id: "zepto", name: "Zepto", price: 540, time: 25 },
            { id: "blinkit", name: "Blinkit", price: 545, time: 28 }
        ]
    },
    {
        id: 37,
        name: "Brown Rice",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/40114002_4-daawat-brown-basmati-rice.jpg",
        tags: ["rice", "brown", "healthy", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 120, time: 15 },
            { id: "zepto", name: "Zepto", price: 115, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 118, time: 14 }
        ]
    },
    {
        id: 38,
        name: "Jasmine Rice",
        qty: "1 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/40160133_3-bb-royal-thai-jasmine-rice.jpg",
        tags: ["rice", "jasmine", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 180, time: 18 },
            { id: "zepto", name: "Zepto", price: 175, time: 15 },
            { id: "blinkit", name: "Blinkit", price: 178, time: 16 }
        ]
    },
    {
        id: 39,
        name: "Ponni Boiled Rice",
        qty: "5 kg",
        image: "https://www.bigbasket.com/media/uploads/p/l/10000465_14-bb-royal-ponni-boiled-rice.jpg",
        tags: ["rice", "ponni", "boiled", "groceries"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 320, time: 20 },
            { id: "zepto", name: "Zepto", price: 310, time: 18 },
            { id: "blinkit", name: "Blinkit", price: 315, time: 19 }
        ]
    },
    {
        id: 40,
        name: "Pears Pure & Gentle Soap",
        qty: "3x125 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1202868_1-pears-pure-gentle-bathing-bar.jpg",
        tags: ["soap", "pears", "bath", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 150, time: 14 },
            { id: "zepto", name: "Zepto", price: 145, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 148, time: 12 }
        ]
    },
    {
        id: 41,
        name: "Lifebuoy Total 10 Soap",
        qty: "4x100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1202888_2-lifebuoy-total-10-germ-protection-bathing-soap-bar.jpg",
        tags: ["soap", "lifebuoy", "bath", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 120, time: 12 },
            { id: "zepto", name: "Zepto", price: 115, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 118, time: 14 }
        ]
    },
    {
        id: 42,
        name: "Lux Orchid Touch Soap",
        qty: "3x100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1204097_1-lux-beauty-soap-for-glowing-skin-rose-vitamin-c-e.jpg",
        tags: ["soap", "lux", "bath", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 110, time: 15 },
            { id: "zepto", name: "Zepto", price: 105, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 108, time: 14 }
        ]
    },
    {
        id: 43,
        name: "Cinthol Original Bath Soap",
        qty: "4x100 g",
        image: "https://www.bigbasket.com/media/uploads/p/l/1202418_3-cinthol-original-bath-soap.jpg",
        tags: ["soap", "cinthol", "bath", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 140, time: 16 },
            { id: "zepto", name: "Zepto", price: 135, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 138, time: 14 }
        ]
    },
    {
        id: 44,
        name: "Head & Shoulders Anti Dandruff Shampoo",
        qty: "340 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/10014601_18-head-shoulders-anti-dandruff-shampoo-cool-menthol.jpg",
        tags: ["shampoo", "head & shoulders", "hair care", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 320, time: 14 },
            { id: "zepto", name: "Zepto", price: 310, time: 10 },
            { id: "blinkit", name: "Blinkit", price: 315, time: 12 }
        ]
    },
    {
        id: 45,
        name: "Pantene Advanced Hair Fall Solution",
        qty: "340 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/40102664_6-pantene-advanced-hair-fall-solution-hair-fall-control-shampoo.jpg",
        tags: ["shampoo", "pantene", "hair care", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 290, time: 15 },
            { id: "zepto", name: "Zepto", price: 280, time: 11 },
            { id: "blinkit", name: "Blinkit", price: 285, time: 13 }
        ]
    },
    {
        id: 46,
        name: "Clinic Plus Strong & Long Shampoo",
        qty: "340 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/20000010_13-clinic-plus-strong-long-health-shampoo.jpg",
        tags: ["shampoo", "clinic plus", "hair care", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 210, time: 12 },
            { id: "zepto", name: "Zepto", price: 200, time: 9 },
            { id: "blinkit", name: "Blinkit", price: 205, time: 11 }
        ]
    },
    {
        id: 47,
        name: "Tresemme Keratin Smooth Shampoo",
        qty: "340 ml",
        image: "https://www.bigbasket.com/media/uploads/p/l/40150912_5-tresemme-pro-protect-sulphate-free-shampoo-for-coloured-hair.jpg",
        tags: ["shampoo", "tresemme", "hair care", "hygiene"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 350, time: 16 },
            { id: "zepto", name: "Zepto", price: 340, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 345, time: 15 }
        ]
    },
     {
        id: 48,
        name: "Rava",
        qty: "1 kg",
        image: "https://www.vijayfoods.com/wp-content/uploads/2022/04/Front-removebg-preview.png",
        tags: ["rava", "cereal", "breakfast", "grains"],
        markets: [
            { id: "swiggy", name: "Swiggy", price: 350, time: 16 },
            { id: "zepto", name: "Zepto", price: 340, time: 12 },
            { id: "blinkit", name: "Blinkit", price: 345, time: 15 }
        ]
    }

];

// --- Initializing Original Prices ---
mockData.forEach(product => {
    product.markets.forEach(market => {
        // Original price is 10% to 35% higher than the mock price
        const markup = 1 + (Math.random() * 0.25 + 0.1);
        market.originalPrice = Math.round(market.price * markup);
    });
});

// --- Simulating Live Price Updates ---
function simulateLivePrices() {
    let hasChanges = false;
    mockData.forEach(product => {
        product.markets.forEach(market => {
            market.hasUpdated = false;
            // 15% chance for a market price to fluctuate
            if (Math.random() < 0.15) {
                // Change price by -₹3 to +₹3
                const change = Math.floor(Math.random() * 7) - 3;
                if (change !== 0) {
                    const newPrice = market.price + change;
                    // Ensure price makes sense
                    if (newPrice > 5 && newPrice < market.originalPrice) {
                        market.price = newPrice;
                        market.hasUpdated = true;
                        hasChanges = true;
                    }
                }
            }
        });
    });

    if (hasChanges && !resultsGrid.classList.contains('hidden') && searchInput.value.trim() !== '') {
        const query = searchInput.value.toLowerCase().trim();
        const results = mockData.filter(product => {
            return product.name.toLowerCase().includes(query) ||
                product.tags.some(tag => tag.includes(query));
        });
        renderResults(results);
    }
}
setInterval(simulateLivePrices, 3500); // Trigger every 3.5 seconds

// --- DOM Elements ---
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearch');
const chips = document.querySelectorAll('.chip');

const initialState = document.getElementById('initialState');
const loadingState = document.getElementById('loadingState');
const noResultsState = document.getElementById('noResultsState');
const resultsGrid = document.getElementById('resultsGrid');

// --- State Management ---
function showState(state) {
    initialState.classList.add('hidden');
    loadingState.classList.add('hidden');
    noResultsState.classList.add('hidden');
    resultsGrid.classList.add('hidden');

    switch (state) {
        case 'initial':
            initialState.classList.remove('hidden');
            break;
        case 'loading':
            loadingState.classList.remove('hidden');
            break;
        case 'no-results':
            noResultsState.classList.remove('hidden');
            break;
        case 'results':
            resultsGrid.classList.remove('hidden');
            break;
    }
}

// --- Logic ---
function findWinners(markets) {
    let minPrice = Infinity;
    let minTime = Infinity;

    markets.forEach(m => {
        if (m.price < minPrice) minPrice = m.price;
        if (m.time < minTime) minTime = m.time;
    });

    return { minPrice, minTime };
}

function createMarketRow(market, minPrice, minTime) {
    const isCheapest = market.price === minPrice;
    const isFastest = market.time === minTime;

    let badgesHTML = '';
    if (isCheapest) badgesHTML += `<span class="badge badge-cheapest">Cheapest</span>`;
    if (isFastest) badgesHTML += `<span class="badge badge-fastest">Fastest</span>`;

    const rowClass = `market-row ${isCheapest ? 'winner-price' : ''} ${isFastest ? 'winner-time' : ''} ${market.hasUpdated ? 'price-updated' : ''}`;

    return `
        <div class="${rowClass}">
            <div class="market-brand market-info" style="display:flex; align-items:center;">
                <div class="brand-icon icon-${market.id}">
                    ${market.name.charAt(0)}
                </div>
                <span class="market-name">${market.name}</span>
            </div>
            <div class="market-details price-time" style="display:flex; flex-direction:column;">
                <div class="price-container">
                    ${market.originalPrice ? `<span class="original-price">₹${market.originalPrice}</span>` : ''}
                    <div class="price live-price">₹${market.price}</div>
                </div>
                <div class="time"><i class="fa-regular fa-clock"></i> ${market.time} mins</div>
            </div>
            ${badgesHTML ? `<div class="badges">${badgesHTML}</div>` : ''}
        </div>
    `;
}

function createProductCard(product) {
    const { minPrice, minTime } = findWinners(product.markets);

    // Sort markets to show cheapest first
    const sortedMarkets = [...product.markets].sort((a, b) => {
        if (a.price !== b.price) return a.price - b.price;
        return a.time - b.time;
    });

    const marketsHTML = sortedMarkets.map(m => createMarketRow(m, minPrice, minTime)).join('');

    return `
        <div class="product-card">
            <div class="product-header" style="display:flex; padding: 1.25rem; border-bottom: 1px solid var(--border-color); background: rgba(0, 0, 0, 0.2);">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div>
                    <h3 class="product-title">${product.name}</h3>
                    <span class="product-qty">${product.qty}</span>
                </div>
            </div>
            <div class="market-list market-comparisons" style="display:flex; flex-direction:column;">
                ${marketsHTML}
            </div>
        </div>
    `;
}

function renderResults(results) {
    resultsGrid.innerHTML = '';

    if (results.length === 0) {
        showState('no-results');
        return;
    }

    const cardsHTML = results.map(product => createProductCard(product)).join('');
    resultsGrid.innerHTML = cardsHTML;
    showState('results');
}

function searchProducts(query) {
    query = query.toLowerCase().trim();

    if (!query) {
        showState('initial');
        clearSearchBtn.classList.add('hidden');
        return;
    }

    clearSearchBtn.classList.remove('hidden');
    showState('loading');

    // Try backend API first; fall back to local mockData on error or when backend returns no matches
    fetchCompare(query).then(results => {
        if (Array.isArray(results) && results.length > 0) {
            renderResults(results);
            return;
        }

        // Backend returned no results — use local mock as fallback
        const localResults = mockData.filter(product => {
            return product.name.toLowerCase().includes(query) ||
                product.tags.some(tag => tag.includes(query));
        });
        // small delay to keep UX consistent
        setTimeout(() => renderResults(localResults), 200);
    }).catch(() => {
        // Simulate API delay for local fallback if backend unreachable
        setTimeout(() => {
            const results = mockData.filter(product => {
                return product.name.toLowerCase().includes(query) ||
                    product.tags.some(tag => tag.includes(query));
            });

            renderResults(results);
        }, 600); // 600ms fake delay for realism
    });
}

// --- Backend fetch helper ---
const BACKEND_BASE = 'http://localhost:5000';

async function fetchCompare(query) {
    try {
        const url = `${BACKEND_BASE}/api/compare?q=${encodeURIComponent(query)}`;
        const resp = await fetch(url, { cache: 'no-store', mode: 'cors' });
        if (!resp.ok) throw new Error('Network response not ok');
        const data = await resp.json();
        // Expecting array of products with same structure as mockData
        return data;
    } catch (err) {
        console.warn('Backend fetch failed, using local data:', err.message);
        throw err;
    }
}

// --- Event Listeners ---
let debounceTimer;

searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value;

    // Quick hide/show clear button without delay
    if (query) {
        clearSearchBtn.classList.remove('hidden');
    } else {
        clearSearchBtn.classList.add('hidden');
        showState('initial');
        return;
    }

    debounceTimer = setTimeout(() => {
        searchProducts(query);
    }, 300); // 300ms debounce
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchInput.focus();
    clearSearchBtn.classList.add('hidden');
    showState('initial');
});

chips.forEach(chip => {
    chip.addEventListener('click', () => {
        const query = chip.getAttribute('data-search');
        searchInput.value = query;
        searchProducts(query);
        // Scroll to results smoothly if on mobile
        window.scrollTo({ top: 100, behavior: 'smooth' });
    });
});

// Focus input on load
window.addEventListener('load', () => {
    searchInput.focus();
});




