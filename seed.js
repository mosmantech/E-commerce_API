// 1. استدعاء المكتبات والموديلات المطلوبة (Topic 3.1: File Setup)
const mongoose = require('mongoose');
const config = require('./config/config'); // إعدادات عنوان الداتا بيز المركزية
const Category = require('./models/Category');
const Product = require('./models/Product');
// دالة الزرع الكبيرة
const seedDatabase = async () => {
  try {
    // الخطوة 3.1: فتح الوصلة مع قاعدة البيانات
    await mongoose.connect(config.MONGO_URI);
    console.log('🔌 لمحنا قاعدة البيانات وربطنا الفيشة بنجاح...');
    // الخطوة 3.2: تنظيف المخازن القديمة (Cleanup Before Seeding)
    // بنمسح أي داتا قديمة عشان نبدأ على نضافه وميحصلش تكرار للإيميلات أو الـ SKU
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log('🗑️ تم تنظيف المخزن تماماً ومسح كل المنتجات والأقسام القديمة.');
    // الخطوة 3.3: زرع الأقسام أولاً (Seed Categories)
    // لازم نزرع الأقسام الأول عشان ناخد الـ IDs بتاعتها نربط بيها المنتجات!
    console.log('🌱 جاري زرع الأقسام الجديدة...');
    
    const electronics = await Category.create({
      name: 'إلكترونيات',
      description: 'أحدث الأجهزة الشاشات واللاب توب'
    });
    const clothes = await Category.create({
      name: 'ملابس',
      description: 'أزياء قطنية مريحة لكل الأعمار'
    });
    // الخطوة 3.3: زرع المنتجات وربطها بالأقسام (Seed Products)
    console.log('🌱 جاري زرع المنتجات وربطها برقم بطاقة القسم (ObjectId)...');
    
    await Product.insertMany([
      {
        name: 'لاب توب جيمنج برو',
        price: 35000,
        stock: 5,
        category: electronics._id // 👈 ربطنا اللاب توب بقسم الإلكترونيات بأخذ الـ ID بتاعه
      },
      {
        name: 'ماوس لاسلكي سريع',
        price: 600,
        stock: 25,
        category: electronics._id // 👈 مربوط بنفس القسم
      },
      {
        name: 'تيشرت أشبال مصر القطني',
        price: 250,
        stock: 100,
        category: clothes._id // 👈 ربطنا التيشرت بقسم الملابس
      }
    ]);
    // الخطوة 3.4: النجاح والتنظيف النهائي (Cleanup & Logging)
    console.log('🎉 مبروك يا فنان! الداتا اتزرعت كلها والمخزن اتملى بضاعة طازة.');
    
    // بنقفل الاتصال بنجاح (0 تعني خروج بدون أخطاء)
    mongoose.connection.close();
    process.exit(0); 
  } catch (err) {
    console.error('❌ كارثة! السكريبت ضرب وهو بيزرع بسبب:', err.message);
    // 1 تعني قفل السكريبت لإن حصلت مشكلة
    process.exit(1); 
  }
};
// تشغيل الفانكشن فوراً
seedDatabase();