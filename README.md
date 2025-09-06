# 🛒 GreenCart Backend API

Backend API untuk aplikasi e-commerce GreenCart yang dibangun dengan Node.js, Express.js, dan MongoDB Atlas.

## 🚀 Features

- **User Authentication** - Registrasi, login, dan logout
- **Seller Management** - Sistem penjual terpisah
- **Product Management** - CRUD produk dengan upload gambar
- **Shopping Cart** - Manajemen keranjang belanja
- **Order Management** - Sistem pemesanan dengan COD
- **Address Management** - Manajemen alamat pengiriman
- **Image Upload** - Upload gambar ke Cloudinary
- **Payment Integration** - Stripe (dalam development)

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer + Cloudinary
- **Payment**: Stripe
- **Deployment**: Vercel

## 📁 Project Structure

```
server/
├── configs/          # Konfigurasi database dan layanan eksternal
│   ├── db.js         # MongoDB connection
│   ├── cloudinary.js # Cloudinary configuration
│   └── multer.js     # File upload configuration
├── controllers/      # Logika bisnis aplikasi
│   ├── userController.js
│   ├── sellerController.js
│   ├── productController.js
│   ├── cartController.js
│   ├── orderController.js
│   └── addressController.js
├── middlewares/      # Middleware untuk autentikasi
│   ├── authUser.js   # User authentication
│   └── authSeller.js # Seller authentication
├── models/          # Schema database MongoDB
│   ├── User.js
│   ├── Product.js
│   ├── Order.js
│   └── Address.js
├── routes/          # Definisi endpoint API
│   ├── userRoute.js
│   ├── sellerRoute.js
│   ├── productRoute.js
│   ├── cartRoutes.js
│   ├── orderRoute.js
│   └── addressRoute.js
├── server.js        # Entry point aplikasi
├── vercel.json      # Konfigurasi Vercel
└── package.json     # Dependencies
```

## 🔧 Installation

1. **Clone repository**
```bash
git clone https://github.com/yourusername/greencart-backend.git
cd greencart-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

4. **Configure environment variables**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
PORT=4000
NODE_ENV=development
```

5. **Run development server**
```bash
npm run server
```

## 📚 API Endpoints

### User Routes (`/api/user`)
- `POST /register` - Registrasi user baru
- `POST /login` - Login user
- `GET /is-auth` - Cek status autentikasi
- `GET /logout` - Logout user

### Product Routes (`/api/product`)
- `POST /add` - Tambah produk (seller only)
- `GET /list` - Daftar semua produk
- `GET /id` - Detail produk by ID
- `POST /stock` - Update stok produk (seller only)

### Cart Routes (`/api/cart`)
- `POST /update` - Update keranjang belanja

### Order Routes (`/api/order`)
- `POST /cod` - Pemesanan COD
- `GET /user` - Pesanan user
- `GET /seller` - Semua pesanan (seller)

### Address Routes (`/api/address`)
- Manajemen alamat pengiriman

### Seller Routes (`/api/seller`)
- `POST /login` - Login seller
- `GET /is-auth` - Cek auth seller
- `GET /logout` - Logout seller

## 🚀 Deployment

### Vercel Deployment

1. **Push ke GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy ke Vercel**
- Connect repository ke Vercel
- Set environment variables di Vercel dashboard
- Deploy otomatis

### Environment Variables untuk Production

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/greencart
JWT_SECRET=your_production_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
NODE_ENV=production
```

## 🔒 Security Features

- Password hashing dengan bcryptjs
- JWT authentication
- HTTP-only cookies
- CORS configuration
- Input validation
- Secure file upload

## 📝 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  cartItems: Object
}
```

### Product
```javascript
{
  name: String,
  description: Array,
  price: Number,
  offerPrice: Number,
  image: Array,
  category: String,
  inStock: Boolean,
  timestamps: true
}
```

### Order
```javascript
{
  userId: String (ref: 'user'),
  items: [{
    product: String (ref: 'product'),
    quantity: Number
  }],
  amount: Number,
  address: String (ref: 'address'),
  status: String,
  paymentType: String,
  isPaid: Boolean,
  timestamps: true
}
```

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Your Name - [@yourusername](https://github.com/yourusername)

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.
