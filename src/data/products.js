// تولید 100 محصول برای داروخانه
const generateProducts = () => {
  const categories = {
    cosmetics: "آرایشی و بهداشتی",
    supplements: "مکمل‌های غذایی",
    sports: "مکمل‌های ورزشی",
    "mother-child": "مادر و کودک",
    medical: "تجهیزات پزشکی",
    pharmacy: "داروخانه",
  };

  const cosmeticsProducts = [
    "کرم آبرسان صورت",
    "شامپو تقویت کننده مو",
    "ماسک صورت طبیعی",
    "رژ لب مات",
    "کرم ضد آفتاب",
    "کرم دور چشم",
    "سرم ویتامین C",
    "کرم پاک کننده",
    "تونر صورت",
    "کرم شب",
    "اسکراب صورت",
    "کرم پودر",
    "ریمل",
    "خط چشم",
    "سایه چشم",
    "کانسیلر",
  ];

  const supplementsProducts = [
    "ویتامین D3",
    "مولتی ویتامین",
    "امگا 3",
    "ویتامین C",
    "کلسیم و منیزیم",
    "ویتامین B12",
    "آهن",
    "زینک",
    "منیزیم",
    "کوآنزیم Q10",
    "پروبیوتیک",
    "کولاژن",
  ];

  const sportsProducts = [
    "پروتئین وی",
    "کراتین مونوهیدرات",
    "BCAA",
    "پری ورک اوت",
    "گلوتامین",
    "کازئین پروتئین",
    "مس گینر",
    "ال-کارنیتین",
    "آرژنین",
    "HMB",
    "ZMA",
    "بتا آلانین",
    "پروتئین گیاهی",
    "آمینو کمپلکس",
    "نیتریک اکساید",
    "فت برنر",
    "CLA",
    "تستوسترون بوستر",
    "پمپ پری ورک اوت",
    "ریکاوری فرمول",
    "انرژی بوستر",
    "پروتئین بار",
  ];

  const motherChildProducts = [
    "شیر خشک نوزاد",
    "پوشک بچه",
    "کرم ضد سوختگی نوزاد",
    "ویتامین D نوزاد",
    "شامپو بچه",
    "کرم مرطوب کننده بچه",
    "دستمال مرطوب",
    "بیبرون",
    "پستانک",
    "غذای کمکی نوزاد",
    "ویتامین بارداری",
    "کرم ترک شکم",
    "پد شیردهی",
    "کرم نوک پستان",
    "تست بارداری",
    "پودر بچه",
    "لوسیون بچه",
    "صابون بچه",
    "شیر پاک کن",
    "کرم پوشک",
    "ضد آفتاب بچه",
    "مولتی ویتامین بچه",
    "آهن بچه",
    "پروبیوتیک بچه",
    "کلسیم بچه",
    "ویتامین C بچه",
    "شربت سرفه بچه",
    "قطره گوش بچه",
  ];

  const medicalProducts = [
    "فشارسنج دیجیتال",
    "تب سنج دیجیتال",
    "گلوکومتر",
    "ماسک N95",
    "دستکش لاتکس",
    "سرنگ یکبار مصرف",
    "گاز استریل",
    "چسب زخم",
    "الکل طبی",
    "بتادین",
    "ترمومتر",
    "استتوسکوپ",
    "اکسیژن ساز",
    "ماساژور",
    "کمربند طبی",
    "زانوبند",
    "آتل",
    "واکر",
    "ویلچر",
    "عصا طبی",
    "تشک مواج",
    "پد گرمایی",
    "کیسه یخ",
    "پمپ انسولین",
    "نبولایزر",
  ];

  const pharmacyProducts = [
    "آسپرین",
    "استامینوفن",
    "ایبوپروفن",
    "شربت سرفه",
    "قطره چشم",
    "آنتی بیوتیک",
    "ضد اسید",
    "قرص سردرد",
    "شربت تب بر",
    "پماد ضد التهاب",
    "قطره گوش",
    "اسپری بینی",
    "قرص ویتامین",
    "شربت آهن",
    "کرم ضد قارچ",
    "ژل ضد درد",
    "قرص فشار خون",
    "انسولین",
    "متفورمین",
    "لوزارتان",
    "آتورواستاتین",
    "امپرازول",
    "سرترالین",
    "لووتیروکسین",
    "آملودیپین",
    "کلونازپام",
    "دیکلوفناک",
    "سیمواستاتین",
    "رانیتیدین",
  ];

  const brands = [
    "نیوا",
    "لورآل",
    "گارنیر",
    "میبلین",
    "یوسرین",
    "سولگار",
    "سنتروم",
    "اپتیموم",
    "نان",
    "پمپرز",
  ];

  const products = [];
  let id = 1;

  // تولید محصولات برای هر دسته
  const addProducts = (productNames, category, basePrice) => {
    productNames.forEach((name) => {
      if (id <= 100) {
        const price = basePrice + Math.random() * 200000;
        const originalPrice = price + price * 0.2;

        products.push({
          id: id++,
          name,
          category,
          price: Math.round(price),
          originalPrice: Math.round(originalPrice),
          image: "/src/assets/p8.jpg",
          description: `${name} با کیفیت بالا و قیمت مناسب`,
          brand: brands[Math.floor(Math.random() * brands.length)],
          inStock: Math.random() > 0.1, // 90% موجود
          rating: 4 + Math.random(),
          reviews: Math.floor(Math.random() * 500) + 50,
        });
      }
    });
  };

  // اضافه کردن محصولات
  addProducts(cosmeticsProducts, "cosmetics", 50000);
  addProducts(supplementsProducts, "supplements", 150000);
  addProducts(sportsProducts, "sports", 300000);
  addProducts(motherChildProducts, "mother-child", 80000);
  addProducts(medicalProducts, "medical", 100000);
  addProducts(pharmacyProducts, "pharmacy", 20000);

  // اضافه کردن محصولات اضافی تا 100 تا شود
  while (products.length < 100) {
    const categories = [
      "cosmetics",
      "supplements",
      "sports",
      "mother-child",
      "medical",
      "pharmacy",
    ];
    const randomCategory =
      categories[Math.floor(Math.random() * categories.length)];
    const price = 50000 + Math.random() * 400000;
    const originalPrice = price + price * 0.2;

    products.push({
      id: id++,
      name: `محصول شماره ${id - 1}`,
      category: randomCategory,
      price: Math.round(price),
      originalPrice: Math.round(originalPrice),
      image: "/src/assets/p8.jpg",
      description: `محصول با کیفیت شماره ${id - 1}`,
      brand: brands[Math.floor(Math.random() * brands.length)],
      inStock: Math.random() > 0.1,
      rating: 4 + Math.random(),
      reviews: Math.floor(Math.random() * 500) + 50,
    });
  }

  return products;
};

export const products = generateProducts();
export default products;
