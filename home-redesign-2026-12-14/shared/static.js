const IMG = "../assets/appImages/";
window.ASSETS = {
  logo: IMG + "logo.png", logoM: IMG + "mobileLogo.png", dling: IMG + "dlingImage.png", hot: IMG + "hotImage.png",
  special: IMG + "specialOfferImage.png", enamad: IMG + "enamadImage.png", samandehi: IMG + "samandehiImage.png",
};
// Footer copy and links come from lib/content/*; category links come from the catalog (home categories here).
window.FOOTER = {
  service: ["پرسش های متداول", "شرایط بازگشت", "راهنمای خرید"],
  info: ["درباره ما", "قوانین و مقررات", "تماس با ما"],
  phone: "۰۶۱۴۲۶۳۷۴۸۴۶", email: "support@madarstyle.com",
  headline: "مادراستایل؛ بزرگترین فروشگاه شمال خوزستان",
  about: "مادراستایل فروشگاه آنلاین و حضوری پوشاک و اکسسوری است که خرید استایل دلخواه را برای همه اعضای خانواده ساده و مطمئن می‌کند. در مادراستایل می‌توانید محصولات اصل برندهای معتبر را با اطلاعات دقیق و قیمت منصفانه ببینید و با چند کلیک سفارش دهید. سفارش‌ها با بسته‌بندی دقیق به سراسر کشور ارسال می‌شوند و در صورت نیاز می‌توانید کالا را تا ۷ روز طبق شرایط بازگشت، مرجوع کنید. تیم پشتیبانی مادراستایل نیز پیش و پس از خرید، در انتخاب سایز، پیگیری سفارش و خدمات پس از فروش همراه شماست.",
  copyright: "تمامی حقوق این وب سایت متعلق به هلدینگ مادر می باشد.",
};
window.SEARCH_HINTS = ["کت‌شلوار بچگانه", "لباس زنانه", "پیراهن مردانه"];
// The live catalog currently has no discounts; add ?discount=1 to preview how every card looks when it has one.
if (/[?&]discount=1/.test(location.search)) {
  ["amazing", "topSelling", "popular", "friday", "hottest"].forEach((k) =>
    HOME[k].forEach((p, i) => {
      if (i % 3 === 1) return;
      p.pct = [20, 30, 15][i % 3]; p.original = p.price; p.price = Math.round((p.original * (100 - p.pct)) / 100 / 1000) * 1000;
    }));
}
