# DibaTech eBooks - FREE Technology & Business eBook Platform

A modern, responsive frontend eBook website for DibaTech, featuring comprehensive FREE technology and business resources.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Comprehensive Categories**: Programming languages, web development, data science, cloud computing, cybersecurity, and more
- **Advanced Search**: Search by title, author, description, or language with filters
- **Book Details**: Detailed book pages with ratings, descriptions, and related books
- **Category Browsing**: Browse books by technology categories
- **FREE Downloads**: All eBooks are completely free to download
- **Mobile Responsive**: Optimized for all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience

## 📚 Categories Included

- **Programming Languages**: JavaScript, Python, Java, and more
- **Web Development**: React.js, Node.js, and modern web technologies
- **Mobile Development**: React Native and cross-platform development
- **Data Science & AI**: Machine learning, data analysis, and AI
- **Cloud Computing**: AWS, Azure, and cloud deployment
- **Cybersecurity**: Ethical hacking and security practices
- **Business & Technology**: Digital transformation and project management
- **Database Systems**: SQL and database design
- **DevOps & Tools**: Docker, Kubernetes, and CI/CD
- **Blockchain & Web3**: Smart contracts and decentralized applications

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **Lucide React**: Beautiful icons
- **Responsive Design**: Mobile-first approach

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dibatech-ebooks
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
dibatech-ebooks/
├── public/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── Footer.jsx
│   │   └── Header.jsx
│   ├── data/
│   │   └── categories.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── BookDetail.jsx
│   │   ├── Category.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   └── Search.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Design Features

- **Color Scheme**: Professional blue and gray color palette
- **Typography**: Inter font family for excellent readability
- **Animations**: Smooth page transitions and hover effects
- **Icons**: Lucide React icons for consistency
- **Cards**: Modern card design with shadows and hover effects
- **Responsive**: Mobile-first design approach

## 📱 Pages

1. **Home**: Hero section, featured categories, and latest books
2. **Category**: Browse books within specific categories
3. **Book Detail**: Comprehensive book information and related books
4. **Search**: Advanced search with filters and sorting
5. **About**: Company information and mission
6. **Contact**: Contact form and company information

## 🔧 Customization

### Adding New Categories

Edit `src/data/categories.js` to add new categories:

```javascript
{
  id: 'new-category',
  name: 'New Category',
  description: 'Description of the new category',
  icon: '🔧',
  color: 'bg-purple-500',
  books: [
    // Add books here
  ]
}
```

### Adding New Books

Add books to existing categories in `src/data/categories.js`:

```javascript
{
  id: 'new-book',
  title: 'New Book Title',
  author: 'Author Name',
  price: 29.99,
  rating: 4.8,
  cover: 'cover-image-url',
  description: 'Book description',
  pages: 400,
  level: 'Beginner to Advanced',
  language: 'Language Name'
}
```

## 🌟 Key Features

- **Search Functionality**: Real-time search with filters
- **Category Navigation**: Easy browsing by technology categories
- **Book Previews**: Detailed book information and ratings
- **Responsive Design**: Works perfectly on all devices
- **Modern UI**: Clean, professional design
- **Fast Performance**: Optimized with Vite
- **SEO Friendly**: Proper meta tags and structure

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support, email info@dibatech.ng or visit our website.

---

**DibaTech eBooks** - Empowering developers and technology professionals with comprehensive learning resources. 