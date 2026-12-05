var ML = "https://images.millerslab.com/image/600x600/new_web/products/"; // Miller's product photos
var CONFIG = {
version: "v1.33",
showSetupChecklist: false,         // off since v1.8 launch
logo: "/images/wyoming-nomad-photography-logo.png",           // transparent PNG; blank shows the text wordmark
email: "wyomingnomad@outlook.com",
phone: "307-272-0931",
location: "338 Hampshire Avenue, Lovell, Wyoming 82431",
bookingUrl: "https://calendly.com/chris-harrison-thegrindhousephoto/session", // calendar booking link
orderPayUrl: "https://www.paypal.com/ncp/payment/YZHT3MZUFWE2E", // PayPal: customer enters the order total
formEndpoint: "https://script.google.com/macros/s/AKfycbwifihxWLaaFM7C5c4u6r1140-Z6qcMqQjpH2Ge8FToAk9RzyE3f6c6JW0xEV7ahBaz/exec", // Google Apps Script web app (Wyoming Nomad Orders sheet)
sportsSiteUrl: "https://thegrindhousephoto.com",
socials: { instagram:"https://www.instagram.com/wyomingnomadphotography/", facebook:"https://www.facebook.com/WyomingNomadPhotography", tiktok:"https://www.tiktok.com/@wyomingnomadphotography", youtube:"", pinterest:"" },
heroImage: "",                     // home hero is now the three-photo layout in the HTML
aboutImage: "/images/chris-harrison-wyoming-portrait-photographer.webp",     // Chris business portrait
minorPhotosCleared: true,          // written permission confirmed Oct 11, 2026; photos added in v1.9
sessions: [
{ id:"mini", name:"Mini Session", fee:150, img:"/images/mini-session-portrait-sample.webp", pos:"center 22%",
specs:[["Time","30 min"],["Edited photos","15"],["Delivery","Flash drive"],["Locations","1"]],
includes:["15 edited photos on a flash drive","Private online gallery for ordering prints","One location, one outfit"],
payUrl:"https://www.paypal.com/ncp/payment/5B339VNRCDHBC" },
{ id:"standard", name:"Standard Portrait Session", fee:200, featured:true, img:"/images/family-portrait-by-the-river-wyoming.webp", pos:"center 25%",
specs:[["Time","1 hour"],["Edited photos","30"],["Delivery","Flash drive"],["Locations","Up to 2"]],
includes:["30 edited photos on a flash drive","Private online gallery for ordering prints","Up to 2 locations and outfit changes"],
payUrl:"https://www.paypal.com/ncp/payment/PKT2KD7QV2JBA" }
],
portfolio: [                       
{ src:"/images/ballerina-portrait-black-tutu-en-pointe.webp", category:"Individuals", alt:"Ballerina in a black tutu en pointe" },
{ src:"/images/senior-portrait-sunset-golden-gate-bridge.webp", category:"Seniors", alt:"Senior portrait at sunset with the Golden Gate Bridge" },
{ src:"/images/couples-portrait-sunset-mountain-lake.webp", category:"Couples", alt:"Couple watching the sunset over a lake" },
{ src:"/images/family-portrait-winter-light-wyoming.webp", category:"Families", alt:"Mother, son and daughter in winter light" },
{ src:"/images/environmental-portrait-textile-artisan.webp", category:"Individuals", alt:"Textile artisan surrounded by her work" },
{ src:"/images/senior-portrait-beach-rocks-golden-hour.webp", category:"Seniors", alt:"Senior sitting on beach rocks at golden hour" },
{ src:"/images/family-portrait-by-the-river-wyoming.webp", category:"Families", alt:"Family of three by the river" },
{ src:"/images/studio-dog-portrait-blue-eye.webp", category:"Pets", alt:"Studio portrait of a dog with one blue eye" },
{ src:"/images/senior-portrait-graffiti-stairs.webp", category:"Seniors", alt:"Senior portrait on graffiti stairs" },
{ src:"/images/newborn-portrait-sleeping-baby-floral-headband.webp", category:"Newborns", alt:"Sleeping newborn with a floral headband", minor:true },
{ src:"/images/child-portrait-wooden-footbridge.webp", category:"Families", alt:"Girl sitting on a wooden footbridge", minor:true },
{ src:"/images/brother-sister-piggyback-family-portrait.webp", category:"Families", alt:"Brother and sister piggyback portrait", minor:true },
{ src:"/images/family-portrait-railroad-tracks-storm-sky.webp", category:"Families", alt:"Family on the railroad tracks under a storm sky", minor:true, pos:"center 100%" },
{ src:"/images/mother-children-portrait-rustic-fence.webp", category:"Families", alt:"Mother, daughter and son by a rustic fence", minor:true }
],
stripPhotos: ["/images/ballerina-portrait-black-tutu-en-pointe.webp","/images/family-portrait-by-the-river-wyoming.webp","/images/studio-dog-portrait-blue-eye.webp","/images/senior-portrait-graffiti-stairs.webp","/images/environmental-portrait-textile-artisan.webp","/images/couples-portrait-sunset-mountain-lake.webp"],
portfolioCategories: ["Seniors","Families","Couples","Individuals","Pets","Newborns"],
fineArt: {
showPlaceholders: false,         // set false at launch: prints with no photo are hidden, and the page hides if none have photos
sizes: ["16x24","20x30","24x36"],
note: "Prices are per print. Made to order and shipped in about two weeks. Shipping is a flat $30 per order, or pick up free in Lovell.",
products: [
{ name:"Fine Art Paper", mock:"print", desc:"Archival lustre paper, unframed. Ready for your own frame.", sizes:{"16x24":59,"20x30":79,"24x36":149} },
{ name:"Framed Print", mock:"frame", desc:"Lab print in a ready to hang frame with clear acrylic. Available up to 20x30.", sizes:{"16x24":259,"20x30":329} },
{ name:"Canvas Gallery Wrap", mock:"canvas", desc:"Wrapped around a wood frame, ready to hang. No frame needed.", sizes:{"16x24":219,"20x30":299,"24x36":409} },
{ name:"Metal Print", mock:"metal", desc:"Printed on aluminum for rich color and a glossy finish. Ready to hang.", sizes:{"16x24":269,"20x30":379,"24x36":569} },
{ name:"Acrylic Print", mock:"acrylic", desc:"Behind a thick layer of clear acrylic. Deep and gallery style.", sizes:{"16x24":449,"20x30":589,"24x36":739} },
{ name:"Wood Print", mock:"wood", desc:"Printed directly on wood. Rustic and warm.", sizes:{"16x24":259,"20x30":339,"24x36":519} }
],
prints: [
{ id:"01", title:"Rose Hour on the Lake", collection:"Landscapes", src:"/images/fine-art-print-rose-hour-on-the-lake.webp", ratio:1.499 },
{ id:"02", title:"Teton Storm Light", collection:"Landscapes", src:"/images/fine-art-print-teton-storm-light-barn-wyoming.webp", ratio:1.499 },
{ id:"03", title:"Light Through the Arches", collection:"Ancient Ruins", src:"/images/fine-art-print-light-through-the-arches-ruins.webp", ratio:1.499 },
{ id:"04", title:"Trail to the Peak", collection:"Landscapes", src:"/images/fine-art-print-trail-to-the-peak.webp", ratio:1.499 },
{ id:"05", title:"Autumn Hideaway", collection:"Forests and Trails", src:"/images/fine-art-print-autumn-hideaway-cabin.webp", ratio:1.0 },
{ id:"06", title:"Winter Passage", collection:"Forests and Trails", src:"/images/fine-art-print-winter-passage-snowy-road.webp", ratio:1.0 },
{ id:"07", title:"Temple of the Storm", collection:"Ancient Ruins", src:"/images/fine-art-print-temple-of-the-storm-lightning.webp", ratio:0.558 },
{ id:"08", title:"The Long Climb", collection:"Forests and Trails", src:"/images/fine-art-print-the-long-climb-jungle-stairs.webp", ratio:0.667 },
{ id:"09", title:"Enchanted Passage", collection:"Forests and Trails", src:"/images/fine-art-print-enchanted-passage-forest.webp", ratio:0.667 },
{ id:"10", title:"Boardwalk to Autumn", collection:"Landscapes", src:"/images/fine-art-print-boardwalk-to-autumn-wyoming.webp", ratio:1.499 },
{ id:"11", title:"Still Water, Stone Shore", collection:"Water and Shore", src:"/images/fine-art-print-still-water-stone-shore.webp", ratio:1.501 },
{ id:"12", title:"The Quiet Pier", collection:"Water and Shore", src:"/images/fine-art-print-the-quiet-pier.webp", ratio:1.501 },
{ id:"13", title:"Devils Tower in Storm Light", collection:"Landscapes", src:"/images/fine-art-print-devils-tower-storm-light-wyoming.webp", ratio:1.499 },
{ id:"14", title:"Sentinel of the Coast", collection:"Wildlife", src:"/images/fine-art-print-sentinel-of-the-coast.webp", ratio:0.667 },
{ id:"15", title:"Temple at Night", collection:"Ancient Ruins", src:"/images/fine-art-print-temple-at-night.webp", ratio:1.499 },
{ id:"16", title:"Lantern at the Dock", collection:"Water and Shore", src:"/images/fine-art-print-lantern-at-the-dock.webp", ratio:0.667 },
{ id:"17", title:"Stepping Stones", collection:"Forests and Trails", src:"/images/fine-art-print-stepping-stones-storm.webp", ratio:0.75 },
{ id:"18", title:"Blush at the Dock", collection:"Water and Shore", src:"/images/fine-art-print-blush-at-the-dock.webp", ratio:1.501 },
{ id:"19", title:"Moored in the Mist", collection:"Water and Shore", src:"/images/fine-art-print-moored-in-the-mist.webp", ratio:1.501 },
{ id:"20", title:"Pier at First Light", collection:"Water and Shore", src:"/images/fine-art-print-pier-at-first-light.webp", ratio:1.501 },
{ id:"21", title:"The Arch in Reflection", collection:"Architecture", src:"/images/fine-art-print-the-arch-in-reflection.webp", ratio:1.499 },
{ id:"22", title:"Aurora over Bighorn Canyon", collection:"Landscapes", src:"/images/fine-art-print-aurora-over-bighorn-canyon-wyoming.webp", ratio:1.777 },
{ id:"23", title:"Frosted Cottonwood", collection:"Landscapes", src:"/images/fine-art-print-frosted-cottonwood-wyoming.webp", ratio:1.244 },
{ id:"24", title:"Moonlight on the Pass", collection:"Landscapes", src:"/images/fine-art-print-moonlight-on-the-pass.webp", ratio:1.25 },
{ id:"25", title:"Volcano Under the Stars", collection:"Landscapes", src:"/images/fine-art-print-volcano-under-the-stars.webp", ratio:1.237 },
{ id:"26", title:"Teton Gold", collection:"Landscapes", src:"/images/fine-art-print-teton-gold-grand-teton-wyoming.webp", ratio:1.501 },
{ id:"27", title:"Bighorn Canyon Horseshoe", collection:"Landscapes", src:"/images/fine-art-print-bighorn-canyon-horseshoe-wyoming.webp", ratio:1.777 },
{ id:"28", title:"Mustang at Golden Hour", collection:"Wildlife", src:"/images/fine-art-print-wild-mustang-golden-hour-wyoming.webp", ratio:1.726 },
{ id:"29", title:"Basin Sunrise", collection:"Landscapes", src:"/images/fine-art-print-big-horn-basin-sunrise-wyoming.webp", ratio:1.777 },
{ id:"30", title:"Tiger in the Rain", collection:"Wildlife", src:"/images/fine-art-print-tiger-in-the-rain.webp", ratio:1.0 }
]
},
pricing: {
note: "Every product is made by Miller's Professional Imaging, the pro lab I trust for color and quality. Order from your private gallery so each product uses your own photo, or add a photo name below.",
taxRate: 0,
groups: ["Prints", "Wall Art", "Books and Cards", "Gifts and Keepsakes", "Digital"],
categories: [
{ name:"Photo Prints", group:"Prints", mock:"print", sample:0, img:ML+"prints/photo-prints/prints-banner.jpg",
desc:"Professional lab prints, color corrected by hand. Lustre finish standard.",
options:[{label:"Lustre finish"},{label:"Metallic paper (extra pop)", pct:20}],
items:[ { size:"Wallets (set of 4)", price:10 }, { size:"4x6", price:5 }, { size:"5x7", price:10 }, { size:"8x10", price:20 },
{ size:"11x14", price:35 }, { size:"16x20", price:60 }, { size:"20x30", price:95 }, { size:"24x36", price:145 } ] },
{ name:"Framed Prints", group:"Prints", mock:"frame", sample:3, img:ML+"wall-art/custom-framing/FRAMING_0000s_0000_1.jpg",
desc:"Lab print in a ready to hang frame with clear acrylic. Frame style chosen together after you order.",
items:[ { size:"8x10", price:89 }, { size:"11x14", price:99 }, { size:"16x20", price:209 }, { size:"20x30", price:299 } ] },
{ name:"Canvas Gallery Wraps", group:"Wall Art", mock:"canvas", sample:0, img:ML+"wall-art/gallery-wraps/GALLERY%20WRAPS_0000s_0000_1.jpg",
desc:"Your photo wrapped around a wood frame, ready to hang. No frame needed.",
options:[{label:"Standard 1.5 inch depth"},{label:"Deep 2.5 inch depth", pct:20}],
items:[ { size:"8x10", price:129 }, { size:"11x14", price:159 }, { size:"12x18", price:179 }, { size:"16x20", price:209 },
{ size:"16x24", price:229 }, { size:"20x30", price:299 }, { size:"24x36", price:399 } ] },
{ name:"Metal Prints", group:"Wall Art", mock:"metal", sample:2, img:ML+"wall-art/vivid-metal-prints/VIVID%20METALS_0000s_0000_1.jpg",
desc:"Printed on aluminum for rich color and a glossy finish.",
options:[{label:"Ready to hang"},{label:"With desk easel (11x14 and smaller)", add:10}],
items:[ { size:"5x7", price:49 }, { size:"8x10", price:75 }, { size:"11x14", price:119 }, { size:"12x18", price:149 },
{ size:"16x20", price:189 }, { size:"20x30", price:329 }, { size:"24x36", price:499 } ] },
{ name:"Acrylic Prints", group:"Wall Art", mock:"acrylic", sample:1, img:ML+"wall-art/gloss-acrylic-prints/FA%20ACRYLICS%20Gloss%201.jpg",
desc:"Behind a thick layer of clear acrylic. Deep, gallery style, ready to hang.",
items:[ { size:"16x16", price:385 }, { size:"12x24", price:415 }, { size:"16x24", price:449 }, { size:"20x30", price:579 }, { size:"24x36", price:729 } ] },
{ name:"Wood Prints", group:"Wall Art", mock:"wood", sample:3, img:ML+"wall-art/wood-prints/WOOD%20PRINTS_0000s_0000_1.jpg",
desc:"Printed directly on wood. Rustic and warm, perfect for a Wyoming wall.",
items:[ { size:"5x7", price:99 }, { size:"8x10", price:119 }, { size:"12x18", price:189 }, { size:"16x24", price:249 }, { size:"20x30", price:329 } ] },
{ name:"Standouts", group:"Wall Art", mock:"standout", sample:5,
desc:"Mounted on a lightweight block with black edges. Hangs flat to the wall, no frame needed.",
items:[ { size:"5x7", price:49 }, { size:"8x10", price:59 }, { size:"11x14", price:99 }, { size:"16x20", price:149 }, { size:"20x30", price:279 } ] },
{ name:"Senior Banners", group:"Wall Art", mock:"banner", sample:1,
desc:"Heavy vinyl with grommets. Graduation parties, senior night, or the bedroom wall.",
items:[ { size:"2x3 ft", price:75 }, { size:"2x4 ft", price:85 }, { size:"3x6 ft", price:149 } ] },
{ name:"Desk Displays", group:"Wall Art", mock:"block", sample:4, img:ML+"presentation/acrylic-blocks/acrylic-block-1.jpg",
desc:"Small displays for a desk, shelf, or mantel.",
items:[ { size:"4x6 Acrylic Block", price:45 }, { size:"8x10 Acrylic Block", price:199 }, { size:"4x6 Metal Print with Easel", price:35 }, { size:"8x10 Metal Print with Easel", price:49 } ] },
{ name:"Photo Books", group:"Books and Cards", mock:"book", sample:3, img:ML+"press/hard-cover-books/Hard%20Cover%20books_0001_2.jpg",
desc:"Hardcover press printed book, 20 pages, designed by me from your gallery.",
items:[ { size:"8x8 hardcover", price:99 }, { size:"10x10 hardcover", price:119 }, { size:"12x12 hardcover", price:139 } ] },
{ name:"Photo Cards", group:"Books and Cards", mock:"card", sample:6, img:ML+"press/flat-cards/Flat-Cards-1.jpg",
desc:"5x7 flat cards with envelopes. Holiday cards, graduation announcements, and thank yous.",
items:[ { size:"Set of 25", price:69 }, { size:"Set of 50", price:119 }, { size:"Set of 100", price:219 } ] },
{ name:"Wall Calendars", group:"Books and Cards", mock:"calendar", sample:2, img:ML+"press/wall-calendars/Calendars-New-001.jpg",
desc:"Twelve months of your photos. A favorite gift for grandparents.",
items:[ { size:"8.5x11", price:59 }, { size:"11x14", price:69 }, { size:"12x18", price:79 } ] },
{ name:"Magnets and Buttons", group:"Gifts and Keepsakes", mock:"button", sample:1,
desc:"For the fridge, the locker, or the backpack.",
items:[ { size:"4x5 Photo Magnet", price:10 }, { size:"2.5x3.5 Magnet Frame", price:12 }, { size:"3.5 inch Button", price:10 } ] },
{ name:"Keychains and Tags", group:"Gifts and Keepsakes", mock:"tag", sample:7,
desc:"Carry your favorite photo everywhere.",
items:[ { size:"Photo Keychain", price:10 }, { size:"Metal Keychain", price:15 }, { size:"Bag Tag", price:12 },
{ size:"Photo Dog Tag", price:12 }, { size:"Metal Dog Tag", price:18 } ] },
{ name:"Drinkware", group:"Gifts and Keepsakes", mock:"mug", sample:4,
desc:"Your photo on the cup you use every day.",
items:[ { size:"16 oz Thermal Mug", price:25 }, { size:"15 oz Ceramic Mug", price:29 }, { size:"Tumbler with Straw", price:25 },
{ size:"Water Bottle", price:25 }, { size:"Stainless Steel Water Bottle", price:35 } ] },
{ name:"Metal Ornaments", group:"Gifts and Keepsakes", mock:"ornament", sample:3, img:"https://images.millerslab.com/image/576x0/new_web/products/photo-gifts/ornaments/Ornaments-01.jpg",
desc:"Mark every year on the tree. Printed on aluminum.",
items:[ { size:"Circle Ornament", price:25 }, { size:"Square Ornate Ornament", price:25 } ] },
{ name:"Keepsake USB Drive", group:"Gifts and Keepsakes", mock:"usb", sample:5, img:ML+"presentation/usb-drives/1-usb-drives.jpg",
desc:"An extra engraved wood or acrylic USB drive with your edited photos. Great for grandparents.",
items:[ { size:"16GB wood or acrylic", price:79 } ] },
{ name:"Digital Downloads", group:"Digital", mock:"digital", sample:0,
desc:"Full resolution files, no watermark, print release for personal use.",
items:[ { size:"Single image", price:25 }, { size:"Full gallery", price:150, perGallery:true } ] }
],
delivery: [
{ id:"pickup", name:"Pickup in Lovell", price:0 },
{ id:"ship", name:"Ship to me", price:12, largePrice:30, needsAddress:true },
{ id:"digital", name:"Digital delivery only", price:0 }
]
}
};
function $(s,r){return (r||document).querySelector(s)||document.createElement("div")}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function money(n){return "$"+n.toFixed(2)}
function safe(fn){try{fn()}catch(e){if(window.console)console.error(e)}}
function toast(t){var el=$("#toast");el.textContent=t;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(function(){el.hidden=true},2600)}
var store={get:function(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
var ICONS={
instagram:'<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
facebook:'<svg viewBox="0 0 24 24"><path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.4l-.5 3.5h-2.8V24C19.6 23.1 24 18.1 24 12.1z"/></svg>',
tiktok:'<svg viewBox="0 0 24 24"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
youtube:'<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
pinterest:'<svg viewBox="0 0 24 24"><path d="M12 0a12 12 0 0 0-4.4 23.2c-.1-.9-.2-2.4 0-3.4l1.4-6s-.4-.7-.4-1.8c0-1.7 1-2.9 2.2-2.9 1 0 1.5.8 1.5 1.7 0 1-.7 2.6-1 4-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.8-2.3 3.8-5.5 0-2.9-2.1-4.9-5-4.9-3.4 0-5.4 2.6-5.4 5.2 0 1 .4 2.1.9 2.7.1.1.1.2.1.4l-.3 1.4c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.9-2.4-4.6 0-3.8 2.7-7.2 7.9-7.2 4.1 0 7.3 2.9 7.3 6.9 0 4.1-2.6 7.4-6.2 7.4-1.2 0-2.4-.6-2.7-1.4l-.8 2.8c-.3 1-1 2.3-1.5 3.1A12 12 0 1 0 12 0z"/></svg>'
};
safe(function(){
$("#version").textContent=CONFIG.version;
$("#year").textContent=new Date().getFullYear();
$("#cEmail").textContent=CONFIG.email; $("#cPhone").textContent=CONFIG.phone; $("#cLoc").textContent=CONFIG.location;
$("#fEmailOut").innerHTML='<a href="mailto:'+CONFIG.email+'">'+CONFIG.email+'</a>';
$("#fPhoneOut").innerHTML='<a href="tel:'+CONFIG.phone.replace(/[^0-9+]/g,"")+'">'+CONFIG.phone+'</a>';
$("#fLocOut").textContent=CONFIG.location;
if(CONFIG.logo){var l=$("#brandLogo");l.src=CONFIG.logo;l.hidden=false;$("#brandText").hidden=true}
if(CONFIG.sportsSiteUrl){$("#sportsA").href=CONFIG.sportsSiteUrl;$("#sportsLink").hidden=false}
});
safe(function(){
var html="";Object.keys(CONFIG.socials).forEach(function(k){var u=CONFIG.socials[k];if(u)html+='<a href="'+u+'" target="_blank" rel="noopener" aria-label="'+k+'">'+ICONS[k]+'</a>'});
$$("[data-socials]").forEach(function(el){el.innerHTML=html;el.hidden=!html});
});
safe(function(){var nav=document.getElementById("nav"),btn=document.getElementById("menuBtn");if(!nav||!btn)return;btn.addEventListener("click",function(){var o=nav.classList.toggle("open");btn.setAttribute("aria-expanded",o)})});
safe(function(){
if(CONFIG.bookingUrl){
$$("[data-book]").forEach(function(a){a.href=CONFIG.bookingUrl;a.target="_blank";a.rel="noopener"});
$("#bookCal").href=CONFIG.bookingUrl;$("#bookRow").hidden=false;
}
});
safe(function(){var f=document.getElementById("filters"),g=document.getElementById("portfolioGrid");if(!f||!g)return;var tiles=$$(".tile",g),cats=["All"].concat(CONFIG.portfolioCategories.filter(function(c){return tiles.some(function(t){return t.dataset.cat===c})}));f.innerHTML=cats.map(function(c){return '<button class="chip" type="button" data-cat="'+c+'" aria-pressed="'+(c==="All")+'">'+c+'</button>'}).join("");f.addEventListener("click",function(e){var c=e.target.dataset.cat;if(!c)return;tiles.forEach(function(t){t.hidden=!(c==="All"||t.dataset.cat===c)});$$(".chip",f).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.cat===c)})})});
safe(function(){
var media=".tile,.hero-frame,.about-photo,.who-img,.session-img,.strip,.product-art,img";
document.addEventListener("contextmenu",function(e){if(e.target.closest(media)){e.preventDefault();toast("Photos are protected. Ask about prints in the shop.")}});
["dragstart","selectstart","copy"].forEach(function(t){document.addEventListener(t,function(e){if(e.target.closest&&e.target.closest(media))e.preventDefault()})});
document.addEventListener("keydown",function(e){var k=(e.key||"").toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="s"||k==="p"||k==="u"))e.preventDefault()});
});
safe(function(){var sel=document.getElementById("fType");if(sel)sel.innerHTML=CONFIG.sessions.map(function(s){return '<option'+(s.featured?' selected':'')+'>'+s.name+' ($'+s.fee+')</option>'}).join("")+'<option>Senior portraits</option><option>Family photos</option><option>Not sure yet</option>'});
function sendForm(data){
return fetch(CONFIG.formEndpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data),redirect:"follow"})
.then(function(r){if(!r.ok)return{ok:false,error:"The server did not accept the form."};return r.json().catch(function(){return{ok:true}})})
.catch(function(){return{ok:false,error:"Could not reach the server. Check your connection and try again."}});
}
var P=CONFIG.pricing,cart=store.get("wnp_cart2",[]);
function fmt(n){return "$"+Number(n).toFixed(2).replace(/\.00$/,"")}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function pubPics(){return CONFIG.portfolio.filter(function(i){return !i.minor||CONFIG.minorPhotosCleared}).map(function(i){return i.src})}
function pic(n){var p=pubPics();return p.length?p[(n||0)%p.length]:""}
function optPrice(base,o){if(!o)return base;return Math.round(base*(1+(o.pct||0)/100))+(o.add||0)}
function mock(c,src){return '<div class="mk mk-'+(c.mock||"print")+'" style="--img:url(\''+src+'\')"><div class="f"></div></div>'}
function shipSel(){return P.delivery.filter(function(d){return d.id===$("#coShip").value})[0]||P.delivery[0]}
function totals(){var sub=cart.reduce(function(s,x){return s+x.price*x.qty},0),d=shipSel(),big=cart.some(function(x){return x.fa}),ship=cart.length?(big&&d.largePrice?d.largePrice:d.price):0,tax=Math.round(sub*(P.taxRate||0)*100)/100;return{sub:sub,ship:ship,shipName:d.name,tax:tax,total:sub+ship+tax}}
function saveCart(){store.set("wnp_cart2",cart);drawCart()}
function drawCart(){
var n=cart.reduce(function(s,i){return s+i.qty},0),c=$("#cartCount");c.textContent=n;c.hidden=!n;
$("#cartLines").innerHTML=cart.map(function(x,i){return '<li class="ci"><div class="th"'+(x.thumb&&x.thumb.indexOf("blob:")!==0?' style="background-image:url(\''+x.thumb+'\')"':'')+'></div><div><b>'+esc(x.product)+', '+esc(x.option)+'</b><small>'+esc(x.photo||"Photo to be confirmed")+'</small></div><span class="q">'+x.qty+' &times; '+fmt(x.price)+'</span><button class="linkbtn" data-rm="'+i+'">Remove</button></li>'}).join("");
$("#cartEmpty").hidden=!!cart.length;$("#cartClear").hidden=!cart.length;$("#checkoutForm").hidden=!cart.length||!$("#orderDone").hidden;
var t=totals();
$("#cartTotals").innerHTML='<div><span>Subtotal</span><span>'+fmt(t.sub)+'</span></div><div><span>'+esc(t.shipName)+'</span><span>'+(t.ship?fmt(t.ship):"Free")+'</span></div>'+(t.tax?'<div><span>Sales tax</span><span>'+fmt(t.tax)+'</span></div>':'')+'<div class="grand"><span>Total</span><span>'+fmt(t.total)+'</span></div>';
var needs=!!shipSel().needsAddress;$("#coAddrWrap").hidden=!needs;$("#coAddr").required=needs;
}
var PK={cat:0,src:"",photo:"",code:"",locked:false};
function openPicker(ci,src,photo,code){
PK={cat:ci||0,src:src||pic(P.categories[ci||0].sample),photo:photo||"",code:code||"",locked:!!photo};
$("#pkCat").innerHTML=P.groups.map(function(g){return '<optgroup label="'+esc(g)+'">'+P.categories.map(function(c,i){return c.group===g?'<option value="'+i+'">'+esc(c.name)+'</option>':''}).join("")+'</optgroup>'}).join("");
$("#pkCat").value=PK.cat;$("#pkQty").value=1;
$("#pkKicker").textContent=PK.locked?"Order photo "+PK.photo:"Order";
$("#pkPhotoWrap").hidden=PK.locked;$("#pkPhoto").value=PK.code?PK.code+" ":"";
fillPicker();$("#picker").hidden=false;$("#pkCat").focus();
}
function fillPicker(){
var c=P.categories[$("#pkCat").value];
$("#pkSize").innerHTML=c.items.map(function(it,i){return '<option value="'+i+'">'+esc(it.size)+(it.perGallery?" (entire gallery)":"")+' &middot; '+fmt(it.price)+'</option>'}).join("");
var o=c.options||[];$("#pkOptWrap").hidden=!o.length;
$("#pkOpt").innerHTML=o.map(function(x,i){return '<option value="'+i+'">'+esc(x.label)+(x.pct?" (+"+x.pct+"%)":x.add?" (+"+fmt(x.add)+")":"")+'</option>'}).join("");
var src=PK.locked?PK.src:pic(c.sample);var m=$("#pkMock");m.className="mk mk-"+(c.mock||"print");m.style.setProperty("--img","url('"+src+"')");
$("#pkTitle").textContent=c.name;$("#pkDesc").textContent=c.desc||"";pkTotal();
}
function pkSel(){var c=P.categories[$("#pkCat").value],it=c.items[$("#pkSize").value],o=(c.options||[])[$("#pkOpt").value]||null,q=Math.max(1,Math.min(99,parseInt($("#pkQty").value,10)||1));return{c:c,it:it,o:o,q:q,unit:optPrice(it.price,o)}}
function pkTotal(){var s=pkSel();$("#pkTotal").textContent=fmt(s.unit*s.q)}
safe(function(){
$("#shopNote").textContent=P.note;
var slug=function(g){return "shop-"+g.toLowerCase().replace(/[^a-z]+/g,"-")};
$("#shopNav").innerHTML=P.groups.map(function(g){return '<button class="chip" type="button" data-jump="'+slug(g)+'">'+esc(g)+'</button>'}).join("");
$("#shopNav").addEventListener("click",function(e){var j=e.target.dataset.jump;if(j)document.getElementById(j).scrollIntoView({behavior:"smooth"})});
$("#shopGroups").innerHTML=P.groups.map(function(g){return '<section class="shop-group" id="'+slug(g)+'"><h3 style="font-size:2rem">'+esc(g)+'</h3><div class="prod-grid">'+
P.categories.map(function(c,ci){if(c.group!==g)return "";
var from=Math.min.apply(null,c.items.map(function(i){return i.price}));
var opts=(c.options||[]).filter(function(o){return o.pct||o.add}).map(function(o){return o.label+" "+(o.pct?"+"+o.pct+"%":"+"+fmt(o.add))}).join(" · ");
var art=c.img?'<img src="'+c.img+'" alt="'+esc(c.name)+' by Miller\'s" loading="lazy" referrerpolicy="no-referrer" data-ci="'+ci+'">':mock(c,pic(c.sample));
return '<article class="prod"><div class="prod-img">'+art+'</div><div class="prod-b"><h3>'+esc(c.name)+'</h3><p>'+esc(c.desc)+'</p><span class="from">'+(c.items.length>1?"From ":"")+fmt(from)+'</span>'+
'<details><summary>Sizes and prices</summary><table class="ptable"><tbody>'+c.items.map(function(it){return '<tr><td>'+esc(it.size)+(it.perGallery?" (entire gallery)":"")+'</td><td>'+fmt(it.price)+'</td></tr>'}).join("")+'</tbody></table>'+(opts?'<span class="opt-note">Options: '+esc(opts)+'</span>':'')+'</details>'+
'<button class="btn small" type="button" data-pick="'+ci+'">Add to cart</button></div></article>'}).join("")+'</div></section>'}).join("");
$$("#shopGroups img[data-ci]").forEach(function(im){im.addEventListener("error",function(){var c=P.categories[im.dataset.ci];im.outerHTML=mock(c,pic(c.sample))})});
$("#shopGroups").addEventListener("click",function(e){var b=e.target.closest("[data-pick]");if(b)openPicker(+b.dataset.pick)});
$("#shopDelivery").innerHTML=P.delivery.map(function(d){return '<tr><td>'+esc(d.name)+'</td><td>'+(d.price?fmt(d.price):"Free")+'</td></tr>'}).join("");
$("#coShip").innerHTML=P.delivery.map(function(d){return '<option value="'+d.id+'">'+esc(d.name)+(d.price?" · "+fmt(d.price):" · Free")+'</option>'}).join("");
$("#pkCat").addEventListener("change",fillPicker);$("#pkSize").addEventListener("change",pkTotal);$("#pkOpt").addEventListener("change",pkTotal);$("#pkQty").addEventListener("input",pkTotal);
function closePk(){$("#picker").hidden=true}
$("#pkCancel").addEventListener("click",closePk);
$("#picker").addEventListener("click",function(e){if(e.target.id==="picker")closePk()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("#picker").hidden)closePk()});
$("#pkAdd").addEventListener("click",function(){
var s=pkSel(),label=s.o&&(s.o.pct||s.o.add)?s.o.label:"";
var photo=s.it.perGallery?"Entire gallery"+(PK.code?" ("+PK.code+")":""):(PK.locked?(PK.code?PK.code+" ":"")+PK.photo:$("#pkPhoto").value.trim());
var option=s.it.size+(label?", "+label:""),key=photo+"|"+s.c.name+"|"+option,ex=cart.filter(function(x){return x.key===key})[0];
if(ex)ex.qty=s.it.perGallery?1:Math.min(99,ex.qty+s.q);
else cart.push({key:key,photo:photo,thumb:PK.locked?"":pic(s.c.sample),product:s.c.name,option:option,price:s.unit,qty:s.it.perGallery?1:s.q});
if(PK.code&&!$("#coGal").value)$("#coGal").value=PK.code;
saveCart();closePk();toast("Added to cart. Check out on the Shop page.");
});
$("#cartLines").addEventListener("click",function(e){if(e.target.dataset.rm){cart.splice(+e.target.dataset.rm,1);saveCart()}});
$("#cartClear").addEventListener("click",function(){cart=[];saveCart()});
$("#coShip").addEventListener("change",drawCart);
$("#checkoutForm").addEventListener("submit",function(e){
e.preventDefault();var f=e.target,m=$("#coMsg");if($("#coHp").value||!cart.length)return;
var bad=[].filter.call(f.querySelectorAll("[required]"),function(x){return !x.value.trim()||(x.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value))});
if(bad.length){m.className="msg full err";m.textContent="Please fill in your name, a valid email"+(shipSel().needsAddress?" and your shipping address":"")+".";bad[0].focus();return}
var t=totals(),d=new Date(),no="WN-"+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0")+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
var lines=cart.map(function(x){return x.qty+" x "+x.product+" "+x.option+", photo "+(x.photo||"to be confirmed")+": "+fmt(x.price*x.qty)});
var data={};new FormData(f).forEach(function(v,k){data[k]=v});delete data.website;
var sum=["Order "+no,"Name: "+data.name,"Email: "+data.email].concat(data.gallery?["Gallery: "+data.gallery]:[],[""],lines,["","Subtotal: "+fmt(t.sub),t.shipName+": "+(t.ship?fmt(t.ship):"Free")],t.tax?["Sales tax: "+fmt(t.tax)]:[],["Total: "+fmt(t.total)],data.address?["","Ship to: "+data.address]:[],data.notes?["Notes: "+data.notes]:[]).join("\n");
function finish(sent){
$("#checkoutForm").hidden=true;var od=$("#orderDone");od.hidden=false;
od.innerHTML='<div class="done"><h3>Order '+(sent?"placed":"ready")+'</h3><p>Order number <b>'+no+'</b>. Tap Pay, enter <b>'+fmt(t.total)+'</b> as the order total, and add your order number in the PayPal note. '+(sent?"A copy of your order is on its way to me.":"Then tap Email order so I get your product list.")+'</p><div class="order-sum">'+esc(sum)+'</div>'+
'<div class="btn-row">'+(CONFIG.orderPayUrl?'<a class="btn accent" href="'+CONFIG.orderPayUrl+'" target="_blank" rel="noopener">Pay '+fmt(t.total)+' with PayPal</a>':'')+(sent?'':'<a class="btn" href="mailto:'+CONFIG.email+'?subject='+encodeURIComponent("Print order "+no)+'&body='+encodeURIComponent(sum)+'">Email order</a>')+'<button class="btn ghost" type="button" id="copyOrder">Copy summary</button><button class="btn ghost" type="button" id="newOrder">Start a new order</button></div></div>';
$("#copyOrder").onclick=function(){try{navigator.clipboard.writeText(sum).then(function(){toast("Copied")})}catch(x){}};
$("#newOrder").onclick=function(){cart=[];od.hidden=true;od.innerHTML="";f.reset();saveCart()};
cart=[];store.set("wnp_cart2",cart);var c=$("#cartCount");c.hidden=true;$("#cartLines").innerHTML="";$("#cartEmpty").hidden=true;$("#cartClear").hidden=true;
}
if(!CONFIG.formEndpoint){finish(false);return}
m.className="msg full";m.textContent="Placing order...";
var payload={formType:"order",_subject:"Print order "+no+" from "+data.name,order_number:no,name:data.name,email:data.email,phone:data.phone,
gallery:data.gallery||"",gallery_title:data.gallery?"Client gallery":"Print shop",delivery:t.shipName,address:data.address||"",
items:lines.join("\n"),subtotal:fmt(t.sub),shipping:t.ship?fmt(t.ship):"Free",tax:fmt(t.tax),total:fmt(t.total),notes:data.notes||"",order:sum,page:location.href.split("#")[0]};
var btn=f.querySelector("button[type=submit]");btn.disabled=true;
sendForm(payload).then(function(res){btn.disabled=false;m.textContent="";if(res.ok)finish(true);else{m.className="msg full err";m.textContent=res.error+" You can also email "+CONFIG.email+"."}});
});
drawCart();
});
safe(function(){
var FA=CONFIG.fineArt;if(!FA)return;
var list=FA.prints.filter(function(p){return p.src||FA.showPlaceholders});
if(!list.length){$("#navPrints").hidden=true;$("#footPrints").parentNode.hidden=true;return}
function minP(pr){return Math.min.apply(null,FA.sizes.filter(function(s){return pr.sizes[s]}).map(function(s){return pr.sizes[s]}))}
var from=Math.min.apply(null,FA.products.map(minP));
var grid=$("#artGrid"),filt=$("#artFilters");
function tile(p){var i=FA.prints.indexOf(p);
return '<button class="art" type="button" data-art="'+i+'">'+(p.src?'<span class="art-img matted"><img src="'+p.src+'" alt="'+esc(p.title)+'" loading="lazy"><img class="wm" src="/images/watermark-black.png" alt=""></span>':'<span class="art-img art-ph"><i>No. '+esc(p.id)+'</i><small>Photo coming soon</small></span>')+
'<span class="art-cap"><b>'+esc(p.title)+'</b><small>'+(p.collection?esc(p.collection)+' &middot; ':'')+'From '+fmt(from)+'</small></span></button>'}
function draw(c){if(!grid.children.length)grid.innerHTML=list.map(tile).join("");$$(".art",grid).forEach(function(b){var p=FA.prints[+b.dataset.art];b.hidden=!(c==="All"||p.collection===c)});$$(".chip",filt).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.c===c)})}
var cols=[];list.forEach(function(p){if(p.collection&&cols.indexOf(p.collection)<0)cols.push(p.collection)});
if(cols.length>1){filt.innerHTML=["All"].concat(cols).map(function(c){return '<button class="chip" type="button" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("");filt.hidden=false;filt.addEventListener("click",function(e){if(e.target.dataset.c)draw(e.target.dataset.c)})}
draw("All");
$("#artMatrix").innerHTML='<thead><tr><th>Finish</th>'+FA.sizes.map(function(s){return '<th>'+s+'</th>'}).join("")+'</tr></thead><tbody>'+
FA.products.map(function(pr){return '<tr><td>'+esc(pr.name)+'</td>'+FA.sizes.map(function(s){return '<td>'+(pr.sizes[s]?fmt(pr.sizes[s]):"n/a")+'</td>'}).join("")+'</tr>'}).join("")+'</tbody>';
$("#artNote").textContent=FA.note||"";
var M={p:null,prod:2,size:FA.sizes[1]};
function amDraw(){
var pr=FA.products[M.prod],q=Math.max(1,Math.min(20,parseInt($("#amQty").value,10)||1));
$("#amProducts").innerHTML=FA.products.map(function(x,i){return '<button class="opt" type="button" data-prod="'+i+'" aria-pressed="'+(i===M.prod)+'">'+esc(x.name)+'<small>From '+fmt(minP(x))+'</small></button>'}).join("");
if(!pr.sizes[M.size])M.size=FA.sizes.filter(function(s){return pr.sizes[s]}).pop();
$("#amSizes").innerHTML=FA.sizes.filter(function(s){return pr.sizes[s]}).map(function(s){return '<button class="opt" type="button" data-size="'+s+'" aria-pressed="'+(s===M.size)+'">'+s+'<small>'+fmt(pr.sizes[s])+'</small></button>'}).join("");
$("#amDesc").textContent=pr.desc;
var m=$("#amMock");m.className="mk mk-"+pr.mock;m.style.setProperty("--img",M.p.src?"url('"+M.p.src+"')":"none");
var f=m.querySelector(".f"),r=M.p.ratio||0.8,W=m.clientWidth||400,H=m.clientHeight||500,fw=Math.min(W*0.78,H*0.72*r);f.style.width=fw+"px";f.style.aspectRatio=String(r);
$("#amPrice").textContent=fmt(pr.sizes[M.size]*q);
}
function amOpen(i){M.p=FA.prints[i];$("#amTitle").textContent=M.p.title;$("#amKicker").textContent="Fine art print"+(M.p.collection?" · "+M.p.collection:"");$("#amQty").value=1;$("#artModal").hidden=false;amDraw();$("#amAdd").focus()}
function amClose(){$("#artModal").hidden=true}
grid.addEventListener("click",function(e){var b=e.target.closest("[data-art]");if(b)amOpen(+b.dataset.art)});
$("#amProducts").addEventListener("click",function(e){var b=e.target.closest("[data-prod]");if(b){M.prod=+b.dataset.prod;amDraw()}});
$("#amSizes").addEventListener("click",function(e){var b=e.target.closest("[data-size]");if(b){M.size=b.dataset.size;amDraw()}});
$("#amQty").addEventListener("input",amDraw);
$("#amClose").addEventListener("click",amClose);
$("#artModal").addEventListener("click",function(e){if(e.target.id==="artModal")amClose()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("#artModal").hidden)amClose()});
$("#amAdd").addEventListener("click",function(){
var pr=FA.products[M.prod],q=Math.max(1,Math.min(20,parseInt($("#amQty").value,10)||1)),photo="Fine art "+M.p.title,key=photo+"|"+pr.name+"|"+M.size,ex=cart.filter(function(x){return x.key===key})[0];
if(ex)ex.qty=Math.min(99,ex.qty+q);else cart.push({key:key,photo:photo,thumb:M.p.src||"",product:pr.name,option:M.size+" in",price:pr.sizes[M.size],qty:q,fa:true});
saveCart();amClose();toast("Added to cart. Check out in the Shop.");
});
});
function b64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
safe(function(){
var form=$("#gateForm"),msg=$("#gateMsg"),galKey=null,blobs=[];
form.addEventListener("submit",function(e){
e.preventDefault();msg.className="msg";msg.textContent="Opening...";
if(!(window.crypto&&crypto.subtle)){msg.className="msg err";msg.textContent="This browser can't open private galleries. Try a current Chrome, Safari or Firefox.";return}
var code=$("#galCode").value.trim().toUpperCase(),pass=$("#galPass").value,enc=new TextEncoder();
crypto.subtle.digest("SHA-256",enc.encode(code)).then(function(h){
return fetch("/galleries/"+hex(h).slice(0,24)+".json",{cache:"no-store"});
}).then(function(r){if(!r.ok)throw new Error("code");return r.json()}).then(function(g){
return crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveKey"]).then(function(k){
return crypto.subtle.deriveKey({name:"PBKDF2",salt:b64(g.salt),iterations:g.iter,hash:"SHA-256"},k,{name:"AES-GCM",length:256},false,["decrypt"]);
}).then(function(key){galKey=key;return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(g.iv)},key,b64(g.data))}).catch(function(){throw new Error("pass")});
}).then(function(plain){
var gal=JSON.parse(new TextDecoder().decode(plain));showGallery(gal,code);msg.textContent="";form.hidden=true;
}).catch(function(err){msg.className="msg err";msg.textContent=err.message==="pass"?"That password doesn't match this gallery. Check the email I sent you.":"No gallery found for that code. Check the spelling and try again."});
});
$("#galClose").addEventListener("click",function(){$("#galleryView").hidden=true;form.hidden=false;$("#galPass").value="";$("#galGrid").innerHTML="";blobs.forEach(function(u){URL.revokeObjectURL(u)});blobs=[];galKey=null});
function showGallery(g,code){
$("#galTitle").textContent=g.title;$("#galCount").textContent=g.images.length+" photos";
$("#galGrid").innerHTML=g.images.map(function(im,i){var name=im.name||("#"+(i+1));return '<div class="gal-tile"><div class="tile ph"><img data-i="'+i+'" alt="'+g.title+' photo '+name+'" draggable="false"><img class="wm" src="/images/watermark.png" alt=""></div><div class="cap"><span>'+name+'</span><button class="linkbtn" data-order="'+name+'">Order prints</button></div></div>'}).join("");
$("#galleryView").hidden=false;
g.images.forEach(function(im,i){
fetch(/^(\/|https?:)/.test(im.src)?im.src:"/"+im.src,{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
return crypto.subtle.decrypt({name:"AES-GCM",iv:b64(im.iv)},galKey,b64(j.d));
}).then(function(plain){
var u=URL.createObjectURL(new Blob([plain],{type:"image/webp"}));blobs.push(u);
var el=$('#galGrid img[data-i="'+i+'"]');if(el){el.src=u;el.parentNode.classList.remove("ph")}
}).catch(function(){});
});
$("#galGrid").onclick=function(e){var n=e.target.dataset.order;if(!n)return;var im=e.target.closest(".gal-tile").querySelector("img[data-i]");openPicker(0,im&&im.src||"",n,code)};
}
});
safe(function(){
var f=$("#contactForm"),m=$("#formMsg");
f.addEventListener("submit",function(e){
e.preventDefault();if($("#fHp").value)return;
if(!CONFIG.formEndpoint){m.className="msg err";m.textContent="The form isn't connected yet. Please email "+CONFIG.email+".";return}
m.className="msg";m.textContent="Sending...";
var d={};new FormData(f).forEach(function(v,k){d[k]=v});
sendForm({formType:"booking",_subject:"Session request from "+d.name,name:d.name,email:d.email,phone:d.phone,session_type:d.session,date:d.dates,location:"",details:d.message,page:location.href.split("#")[0]})
.then(function(res){if(res.ok){m.className="msg ok";m.textContent="Thanks! Your message is in. I'll reply within two days.";f.reset()}else{m.className="msg err";m.textContent=res.error+" You can also email "+CONFIG.email+"."}});
});
});
safe(function(){
if(!CONFIG.showSetupChecklist)return;
var todo=[];
if(!CONFIG.logo)todo.push("Logo");
if(!CONFIG.bookingUrl)todo.push("Booking link");
if(!CONFIG.sessions.every(function(s){return s.payUrl}))todo.push("Session payment links");
if(!CONFIG.orderPayUrl)todo.push("Order payment link");
if(!CONFIG.formEndpoint)todo.push("Contact form and order endpoint");
if(!Object.keys(CONFIG.socials).some(function(k){return CONFIG.socials[k]}))todo.push("Social links");
if(!CONFIG.minorPhotosCleared&&CONFIG.portfolio.some(function(i){return i.minor}))todo.push("Confirm parent permission for held photos");
if(!CONFIG.aboutImage)todo.push("About photo");
$("#setupList").innerHTML=todo.map(function(t){return "<li>"+t+"</li>"}).join("");
$("#setup").hidden=!todo.length;
});