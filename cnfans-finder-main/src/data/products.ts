// 📁 src/data/products.ts
// Product data file - regenerate from Excel script

export interface Product {
  id: string;
  title: string;
  brand: string;
  category: string;
  image: string;
  originalUrl: string;
  isNew: boolean;
  price: number;
  priceCNY: number;
  priceUSD: number;
  currency: string;
}

export const products: Product[] = [
  {
    id: "7233949100",
    title: "Birkenstock Boston",
    brand: "Birkenstock",
    category: "Chaussures",
    image: "https://www.tower-london.fr/cdn/shop/files/35868865-420b-424a-88ed-5a685c555879.jpg?v=1730120806",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7233949100&ref=212491",
    isNew: true,
    price: 19.24,
    priceCNY: 159.0,
    priceUSD: 22.58,
    currency: "EUR"
  },
  {
    id: "733761829621",
    title: "Socks Nike",
    brand: "Nike",
    category: "Accessoires",
    image: "https://noirfonce.fr/cdn/shop/products/nike-everyday-plus-socks-black-dv9475-010.jpg?v=1679604293",
    originalUrl: "https://cnfans.com/product?platform=ALI_1688&id=733761829621&ref=212491",
    isNew: true,
    price: 2.42,
    priceCNY: 20.0,
    priceUSD: 2.84,
    currency: "EUR"
  },
  {
    id: "669472226357",
    title: "Supreme Bags",
    brand: "Supreme",
    category: "Accessoires",
    image: "https://cdn.findqc.com/gbs/20250403/m910ufz9_fg54.jpg",
    originalUrl: "https://cnfans.com/product?platform=ALI_1688&id=669472226357&ref=212491",
    isNew: true,
    price: 4.96,
    priceCNY: 41.0,
    priceUSD: 5.82,
    currency: "EUR"
  },
  {
    id: "7303775374",
    title: "Yeezy Slide",
    brand: "Yeezy",
    category: "Chaussures",
    image: "https://cdn.shopify.com/s/files/1/2358/2817/products/yeezy-slide-onyx_1.png?v=1664208163",
    originalUrl: "https://cnfans.com/product?platform=WEIDIAN&id=7303775374&ref=212491",
    isNew: true,
    price: 13.43,
    priceCNY: 111.0,
    priceUSD: 15.76,
    currency: "EUR"
  },
  {
    id: "6990966530",
    title: "RL Zip",
    brand: "Ralph Lauren",
    category: "Vetements",
    image: "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1304684_lifestyle?wid=600&hei=600&fmt=jpeg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=6990966530&ref=212491",
    isNew: true,
    price: 23.59,
    priceCNY: 195.0,
    priceUSD: 27.69,
    currency: "EUR"
  },
  {
    id: "624002677203",
    title: "Hermes Belt",
    brand: "Hermes",
    category: "Mode Homme",
    image: "https://a.1stdibscdn.com/hermes-black-x-blue-size-90-32mm-reversible-h-logo-belt-brushed-silver-121h59-for-sale/v_24092/v_149279321646143202582/v_14927932_1646143203196_bg_processed.jpg",
    originalUrl: "https://cnfans.com/product?platform=TAOBAO&id=624002677203&ref=212491",
    isNew: true,
    price: 2.18,
    priceCNY: 18.0,
    priceUSD: 2.56,
    currency: "EUR"
  },
  {
    id: "6338187156",
    title: "Arc'Teryx Alpha SV",
    brand: "Arc'teryx",
    category: "Nouveautés",
    image: "https://images.arcteryx.com/F24/1350x1710/Alpha-SV-Jacket-Black.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=6338187156&ref=212491",
    isNew: true,
    price: 48.4,
    priceCNY: 400.0,
    priceUSD: 56.8,
    currency: "EUR"
  },
  {
    id: "7385422431",
    title: "RL T-Shirt",
    brand: "Ralph Lauren",
    category: "Vetements",
    image: "https://www.lothaire.fr/cdn/shop/products/polo-ralph-lauren-t-shirt-ajuste-a-logo-brode-192761.jpg?v=1658781875",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7385422431&ref=212491",
    isNew: true,
    price: 7.02,
    priceCNY: 58.0,
    priceUSD: 8.24,
    currency: "EUR"
  },
  {
    id: "7441986075-1",
    title: "Wallet Sulpice",
    brand: "Goyard",
    category: "Accessoires",
    image: "https://cdn-images.farfetch-contents.com/22/84/93/98/22849398_53276173_1000.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7441986075&ref=212491",
    isNew: true,
    price: 8.23,
    priceCNY: 68.0,
    priceUSD: 9.66,
    currency: "EUR"
  },
  {
    id: "7304785809",
    title: "Chanel Fragance N5",
    brand: "Chanel",
    category: "Parfums",
    image: "https://www.chanel.com/images//t_one//w_0.51,h_0.51,c_crop/q_auto:good,f_autoplus,fl_lossy,dpr_1.1/w_1240/n-5-eau-de-parfum-spray-3-4fl-oz--packshot-default-125530-9564912943134.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7304785809&ref=212491",
    isNew: true,
    price: 13.91,
    priceCNY: 115.0,
    priceUSD: 16.33,
    currency: "EUR"
  },
  {
    id: "7441986075-2",
    title: "Wallet Victoire",
    brand: "Goyard",
    category: "Accessoires",
    image: "https://image.goxip.com/_j3rsOGUmmAVD7fQwNRvQLurOsg=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimages.stockx.com%2Fimages%2FGoyard-Victoire-Wallet-Black-Natural-V.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7441986075&ref=212491",
    isNew: true,
    price: 10.65,
    priceCNY: 88.0,
    priceUSD: 12.5,
    currency: "EUR"
  },
  {
    id: "7241324393",
    title: "RL Polo",
    brand: "Ralph Lauren",
    category: "Vetements",
    image: "https://photos6.spartoo.com/photos/188/18830877/18830877_1200_A.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7241324393&ref=212491",
    isNew: true,
    price: 11.49,
    priceCNY: 95.0,
    priceUSD: 13.49,
    currency: "EUR"
  },
  {
    id: "7441986075-3",
    title: "Sacoche GY",
    brand: "Goyard",
    category: "Accessoires",
    image: "https://media.monogramparis.com/393162/sac-bandouliere-goyard-toile-monogramme-gris.webp",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7441986075&ref=212491",
    isNew: true,
    price: 21.78,
    priceCNY: 180.0,
    priceUSD: 25.56,
    currency: "EUR"
  },
  {
    id: "7428545388",
    title: "ZIP C.P Company",
    brand: "C.P Company",
    category: "Vetements",
    image: "https://www.onudesignerwear.com/images/cp-company-front-goggle-diagonal-fleece-hoody-black-999-p14907-20692_image.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7428545388&ref=212491",
    isNew: true,
    price: 14.04,
    priceCNY: 116.0,
    priceUSD: 16.47,
    currency: "EUR"
  },
  {
    id: "7407518126",
    title: "SWEAT Stussy",
    brand: "Stussy",
    category: "Vetements",
    image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/pullgiletsweat-stussy-en-coton-rose-49419107-1_3.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7407518126&ref=212491",
    isNew: true,
    price: 11.86,
    priceCNY: 98.0,
    priceUSD: 13.92,
    currency: "EUR"
  },
  {
    id: "7262040395",
    title: "Miu Miu Bag",
    brand: "Miu Miu",
    category: "Accessoires",
    image: "https://cdn-images.farfetch-contents.com/19/31/66/69/19316669_42697022_1000.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7262040395&ref=212491",
    isNew: true,
    price: 24.2,
    priceCNY: 200.0,
    priceUSD: 28.4,
    currency: "EUR"
  },
  {
    id: "7389685693",
    title: "Loewe Puzzle",
    brand: "Loewe",
    category: "Accessoires",
    image: "https://www.loewe.com/dw/image/v2/BGQB_PRD/on/demandware.static/-/Sites-loewe-master/default/dw4d0e88a3/images/A510P35X26_2530_M/A510P35X26_2530_M_1.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7389685693&ref=212491",
    isNew: true,
    price: 36.3,
    priceCNY: 300.0,
    priceUSD: 42.6,
    currency: "EUR"
  },
  {
    id: "7456123789",
    title: "Nike Air Max 97",
    brand: "Nike",
    category: "Chaussures",
    image: "https://static.nike.com/a/images/t_PDP_1280_v1/f_auto,q_auto:eco/11b9d65e-ccf0-45e7-9e59-6268cc8b6780/air-max-97-shoes-3sdMGZ.png",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7456123789&ref=212491",
    isNew: false,
    price: 45.32,
    priceCNY: 375.0,
    priceUSD: 53.18,
    currency: "EUR"
  },
  {
    id: "7512398745",
    title: "Balenciaga Track",
    brand: "Balenciaga",
    category: "Chaussures",
    image: "https://balenciaga.dam.kering.com/m/6c4f9dc3c6f3d0fb/Large-542023W3AC21000_F.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7512398745&ref=212491",
    isNew: false,
    price: 62.48,
    priceCNY: 516.0,
    priceUSD: 73.32,
    currency: "EUR"
  },
  {
    id: "7623145896",
    title: "Louis Vuitton Belt",
    brand: "Louis Vuitton",
    category: "Accessoires",
    image: "https://eu.louisvuitton.com/images/is/image/lv/1/PP_VP_L/louis-vuitton-lv-initiales-40mm-reversible-belt-belts--M0575V_PM2_Front%20view.png",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7623145896&ref=212491",
    isNew: false,
    price: 18.15,
    priceCNY: 150.0,
    priceUSD: 21.3,
    currency: "EUR"
  },
  {
    id: "7734256987",
    title: "Stone Island Crewneck",
    brand: "Stone Island",
    category: "Vetements",
    image: "https://cdn.shopify.com/s/files/1/0049/0154/7990/products/802562720V0020_1.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7734256987&ref=212491",
    isNew: false,
    price: 28.31,
    priceCNY: 234.0,
    priceUSD: 33.23,
    currency: "EUR"
  },
  {
    id: "7845367198",
    title: "Prada Re-Nylon Bag",
    brand: "Prada",
    category: "Accessoires",
    image: "https://www.prada.com/content/dam/pradabkg_products/2/2VH/2VH113/2DMGF0002/2VH113_2DMG_F0002_V_OOO_SLF.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7845367198&ref=212491",
    isNew: true,
    price: 42.35,
    priceCNY: 350.0,
    priceUSD: 49.7,
    currency: "EUR"
  },
  {
    id: "7956478209",
    title: "Dior Saddle Bag",
    brand: "Dior",
    category: "Accessoires",
    image: "https://www.dior.com/couture/ecommerce/media/catalog/product/K/y/1615886558_1ADPO093YKY_H05E_E01_ZHC.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=7956478209&ref=212491",
    isNew: true,
    price: 55.66,
    priceCNY: 460.0,
    priceUSD: 65.32,
    currency: "EUR"
  },
  {
    id: "8067589310",
    title: "Off-White Belt",
    brand: "Off-White",
    category: "Accessoires",
    image: "https://cdn-images.farfetch-contents.com/12/51/87/40/12518740_11948389_1000.jpg",
    originalUrl: "https://cnfans.com/product?platform=Weidian&id=8067589310&ref=212491",
    isNew: false,
    price: 12.1,
    priceCNY: 100.0,
    priceUSD: 14.2,
    currency: "EUR"
  }
];

// Get unique brands
export const getBrands = (): string[] => {
  return [...new Set(products.map(p => p.brand))].sort();
};

// Get unique categories
export const getCategories = (): string[] => {
  return [...new Set(products.map(p => p.category))].sort();
};

// Get product by ID
export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

// Get new products
export const getNewProducts = (): Product[] => {
  return products.filter(p => p.isNew);
};

// Get popular products (by price range as a proxy)
export const getPopularProducts = (): Product[] => {
  return products.slice(0, 8);
};
