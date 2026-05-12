# 🍓 Premium Jam Slider

A stunning, interactive product slider showcasing premium homemade jams with smooth 3D animations, parallax effects, and responsive design.

![Premium Jam Slider](https://img.shields.io/badge/React-18.3.1-blue) ![Vite](https://img.shields.io/badge/Vite-5.2.11-purple) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-cyan)

## ✨ Features

- 🎨 **Beautiful 3D Animations** - Smooth jar rotations with Framer Motion
- 🎬 **Background Video Transitions** - Dynamic video backgrounds for each product
- ⌨️ **Keyboard Navigation** - Arrow keys support for easy browsing
- 📊 **Progress Indicators** - Interactive dots and counter
- 🌊 **Parallax Effects** - Smooth background text animations
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- 🎯 **Hover Effects** - Interactive elements with smooth transitions
- ♾️ **Infinite Loop** - Seamless carousel experience
- 🖱️ **Touch/Swipe Support** - Mobile-friendly gestures

## 🎭 Products Showcase

1. **Cherry Vanilla** - Rich blend of sun-ripened cherries and smooth vanilla
2. **Blueberry Lavender** - Delicate blend with calming floral notes
3. **Green Apple Mint** - Crisp and refreshing fusion
4. **Peach Ginger** - Golden jam with gentle heat

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/premium-jam-slider.git

# Navigate to project directory
cd premium-jam-slider

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 📦 Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 18.3.1** - UI library
- **Vite 5.2.11** - Build tool
- **Tailwind CSS 3.4.19** - Styling
- **Framer Motion 11.18.2** - Animations
- **Swiper 11.2.10** - Carousel functionality
- **Lucide React 1.14.0** - Icons

## 📁 Project Structure

```
premium-jam-slider/
├── public/
│   └── assets/
│       ├── *.mp4              # Background videos
│       ├── *.webp/*.png       # Jar images
│       ├── *-logo.png         # Brand logos
│       ├── *-symbol.png       # Brand symbols
│       └── bg-texture-main.jpg # Card background
├── src/
│   ├── components/
│   │   └── JamSlider.jsx      # Main slider component
│   ├── data.js                # Product data
│   ├── App.jsx                # Root component
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎮 Usage

### Keyboard Controls

- `←` or `↑` - Previous slide
- `→` or `↓` - Next slide

### Mouse/Touch Controls

- Click **PREV/NEXT** buttons
- Click **progress dots** for direct navigation
- **Swipe** on mobile devices
- **Hover** on elements for interactive effects

## 🎨 Customization

### Adding New Products

Edit `src/data.js`:

```javascript
export const sliderData = [
  {
    id: 5,
    num: "05",
    title: "your jam name",
    description: "Your description here...",
    buttonColor: "bg-[#yourcolor]",
    textColor: "text-[#yourcolor]",
    video: "/assets/your-video.mp4",
    jarImg: "/assets/your-jar.webp",
    logo: "/assets/your-logo.png",
    symbol: "/assets/your-symbol.png",
  }
];
```

### Styling

- **Colors**: Update in `data.js` for each product
- **Fonts**: Modify in `tailwind.config.js`
- **Animations**: Adjust in `JamSlider.jsx`

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Created with ❤️ by [Your Name]

## 🙏 Acknowledgments

- Design inspired by Slider Revolution
- Fonts from Google Fonts
- Icons from Lucide React

## 📞 Support

For support, email your@email.com or open an issue on GitHub.

---

⭐ Star this repo if you like it!
