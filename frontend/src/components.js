import React, { useState } from 'react';

// Sample data to mock the original website content
const categories = [
  {
    id: 1,
    name: 'أسلاك الشحن',
    nameEn: 'Charging Cables',
    image: 'https://images.unsplash.com/photo-1492107376256-4026437926cd',
    color: 'bg-gradient-to-br from-yellow-400 to-orange-500'
  },
  {
    id: 2,
    name: 'البطاريات المتنقلة',
    nameEn: 'Power Banks',
    image: 'https://images.unsplash.com/photo-1656053418912-ae7b147d8168',
    color: 'bg-gradient-to-br from-orange-500 to-red-500'
  },
  {
    id: 3,
    name: 'منتجات بالجملة',
    nameEn: 'Wholesale Products',
    image: 'https://images.pexels.com/photos/3434997/pexels-photo-3434997.jpeg',
    color: 'bg-gradient-to-br from-gray-400 to-gray-600'
  },
  {
    id: 4,
    name: 'شواحن السيارة',
    nameEn: 'Car Chargers',
    image: 'https://images.unsplash.com/photo-1473831818960-c89731aabc3e',
    color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
  },
  {
    id: 5,
    name: 'ساعات ذكية',
    nameEn: 'Smart Watches',
    image: 'https://images.unsplash.com/photo-1579721840641-7d0e67f1204e',
    color: 'bg-gradient-to-br from-teal-500 to-green-600'
  },
  {
    id: 6,
    name: 'شواحن جدارية',
    nameEn: 'Wall Chargers',
    image: 'https://images.unsplash.com/photo-1515709790051-40aecd0710ed',
    color: 'bg-gradient-to-br from-green-500 to-lime-500'
  }
];

const products = [
  {
    id: 1,
    name: 'شاحن سيارة متعدد USB-A',
    nameEn: 'USB-A Multi Car Charger',
    price: 24,
    image: 'https://images.unsplash.com/photo-1473831818960-c89731aabc3e',
    category: 'شواحن السيارة',
    isNew: true
  },
  {
    id: 2,
    name: 'عصفور ذكي مع أصوات التصفيق',
    nameEn: 'Smart Bird with Clapping Sounds',
    price: 11.25,
    image: 'https://images.unsplash.com/photo-1577054533619-87061b764cb1',
    category: 'ألعاب',
    isNew: true
  },
  {
    id: 3,
    name: 'شاحن سيارة مع شحن USB-A',
    nameEn: 'Car Charger with USB-A',
    price: 8.25,
    image: 'https://images.unsplash.com/photo-1492107376256-4026437926cd',
    category: 'شواحن السيارة',
    isNew: false
  },
  {
    id: 4,
    name: 'شنطة كتف للرجال - ثل أسود',
    nameEn: 'Men\'s Shoulder Bag - Black',
    price: 19,
    image: 'https://images.pexels.com/photos/11065504/pexels-photo-11065504.jpeg',
    category: 'حقائب',
    isNew: false
  },
  {
    id: 5,
    name: 'ساعة ذكية رياضية',
    nameEn: 'Sports Smart Watch',
    price: 45,
    image: 'https://images.unsplash.com/photo-1579721840641-7d0e67f1204e',
    category: 'ساعات ذكية',
    isNew: true
  },
  {
    id: 6,
    name: 'سوار لياقة بدنية',
    nameEn: 'Fitness Band',
    price: 32,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6',
    category: 'ساعات ذكية',
    isNew: false
  },
  {
    id: 7,
    name: 'كابل شحن USB متعدد الأغراض',
    nameEn: 'Multi-Purpose USB Cable',
    price: 15,
    image: 'https://images.unsplash.com/photo-1585995603413-eb35b5f4a50b',
    category: 'أسلاك الشحن',
    isNew: true
  },
  {
    id: 8,
    name: 'يد تحكم ألعاب بيضاء',
    nameEn: 'White Gaming Controller',
    price: 85,
    image: 'https://images.unsplash.com/photo-1588872444509-d350e4aab61e',
    category: 'ألعاب',
    isNew: false
  }
];

const navItems = [
  { name: 'تكميرات رقمية', href: '#' },
  { name: 'محول وموصلات', href: '#' },
  { name: 'الأجهزة المنزلية', href: '#' },
  { name: 'اكسسوارات متكية', href: '#' },
  { name: 'معدات التصوير', href: '#' },
  { name: 'أجهزة راديو', href: '#' },
  { name: 'حقائب ومحافظ', href: '#' },
  { name: 'الهايا', href: '#' }
];

const topNavItems = [
  { name: 'سياسة الاستبدال والاسترجاع', href: '#' },
  { name: 'سياسة الشحن والتوصيل', href: '#' },
  { name: 'سياسة الشحن والتوصيل', href: '#' }
];

export const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="bg-white shadow-sm" dir="rtl">
      {/* Top Navigation */}
      <div className="bg-gray-50 py-2 text-sm text-gray-600">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex space-x-4 space-x-reverse">
            <span>contact@jooood.com</span>
          </div>
          <div className="flex space-x-4 space-x-reverse">
            {topNavItems.map((item, index) => (
              <a key={index} href={item.href} className="hover:text-gray-900">
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-bold text-xl">
                J
              </div>
              <span className="mr-2 text-2xl font-bold text-gray-800">جوووود</span>
            </div>

            {/* Navigation Menu */}
            <nav className="hidden lg:flex space-x-8 space-x-reverse">
              {navItems.map((item, index) => (
                <a key={index} href={item.href} className="text-gray-700 hover:text-orange-500 font-medium">
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Cart and User Actions */}
            <div className="flex items-center space-x-4 space-x-reverse">
              <button className="text-gray-700 hover:text-orange-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <button 
                onClick={onCartClick}
                className="relative text-gray-700 hover:text-orange-500"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <span className="text-gray-500">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div className="bg-gray-50 py-3">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-6 space-x-reverse">
              <a href="#" className="text-gray-700 hover:text-orange-500">السياسات ▼</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">ساعات ذكية</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">ملحقات الأجهزة اللوحية</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">الأجهزة اللوحية</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">الطاقة الشمسية</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">البحث</a>
              <a href="#" className="text-gray-700 hover:text-orange-500">سياسة الطبئة</a>
            </div>
            <div className="text-gray-600">
              المتاجر التجارية
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export const CategoryCard = ({ category, onClick }) => {
  return (
    <div 
      onClick={() => onClick(category)}
      className={`${category.color} rounded-2xl p-6 cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl relative overflow-hidden`}
    >
      <div className="flex items-center justify-between h-32">
        <div className="text-white">
          <h3 className="text-xl font-bold mb-2">{category.name}</h3>
          <button className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-lg hover:bg-opacity-30 transition-all">
            تسوق الآن
          </button>
        </div>
        <div className="w-24 h-24 overflow-hidden rounded-lg">
          <img 
            src={category.image} 
            alt={category.name} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export const ProductCard = ({ product, onAddToCart, onToggleFavorite, isFavorite }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button 
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute top-3 left-3 p-2 rounded-full transition-all ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'
          }`}
        >
          <svg className="w-5 h-5" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            جديد
          </span>
        )}
      </div>
      <div className="p-4" dir="rtl">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
        <div className="flex justify-between items-center mb-4">
          <span className="text-xl font-bold text-orange-500">{product.price} ر.س</span>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full bg-gray-100 hover:bg-orange-500 hover:text-white text-gray-700 font-medium py-2 px-4 rounded-lg transition-all duration-300 border border-gray-200"
        >
          إضافة للسلة
        </button>
      </div>
    </div>
  );
};

export const ProductGrid = ({ title, products, onAddToCart, onToggleFavorite, favorites }) => {
  return (
    <section className="py-8" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <div className="flex space-x-2 space-x-reverse">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favorites.includes(product.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const WhatsAppWidget = () => {
  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all cursor-pointer group">
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
        </svg>
        <div className="absolute bottom-full left-0 mb-2 px-3 py-1 bg-gray-800 text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          كيف يمكنني مساعدتك؟
        </div>
      </div>
    </div>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-bold text-xl">
                J
              </div>
              <span className="mr-2 text-2xl font-bold">جوووود</span>
            </div>
            <p className="text-gray-300 mb-4">
              متجر إلكتروني متخصص في بيع الإلكترونيات والإكسسوارات عالية الجودة
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-300 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.219-.359-1.219c0-1.141.662-1.992 1.488-1.992.219 0 .359.16.359.359 0 .219-.141.578-.219.895-.199.859.428 1.578 1.266 1.578 1.521 0 2.697-1.602 2.697-3.918 0-2.048-1.479-3.478-3.598-3.478-2.449 0-3.878 1.835-3.878 3.734 0 .741.285 1.534.641 1.956a.142.142 0 01.033.137c-.105.438-.357 1.407-.404 1.604-.059.219-.219.266-.5.16-1.781-.832-2.896-3.448-2.896-5.554 0-4.529 3.297-8.691 9.509-8.691 4.987 0 8.866 3.558 8.866 8.309 0 4.958-3.126 8.947-7.461 8.947-1.456 0-2.826-.756-3.294-1.756 0 0-.719 2.748-.895 3.42-.323 1.238-1.199 2.79-1.785 3.734 1.346.412 2.772.633 4.248.633 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.012.001z" clipRule="evenodd"/>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">من نحن</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">اتصل بنا</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">سياسة الخصوصية</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">الشروط والأحكام</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">خدمة العملاء</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">مركز المساعدة</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">تتبع الطلب</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">الإرجاع والاستبدال</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">الشحن والتوصيل</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <div className="space-y-2 text-gray-300">
              <p>📞 +966 123 456 789</p>
              <p>📧 contact@jooood.com</p>
              <p>📍 الرياض، المملكة العربية السعودية</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 جوووود. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

// Export all data for use in main App
export { categories, products, navItems, topNavItems };