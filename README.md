# 🇳🇵 Explore Nepal

A comprehensive website showcasing Nepal's rich history, diverse cultures, traditions, and national pride.

## 📋 Table of Contents
- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Pages](#pages)
- [Contributing](#contributing)
- [License](#license)

## 🌟 About

Explore Nepal is a digital platform dedicated to promoting the unique beauty, culture, and heritage of Nepal. This website provides detailed information about Nepal's history from prehistoric times to the modern federal republic, showcases diverse ethnic cultures, and highlights the nation's pride including Mount Everest, Lord Buddha's birthplace, and the brave Gurkhas.

## ✨ Features

- **Responsive Design**: Fully responsive layout that works seamlessly on desktop, tablet, and mobile devices
- **Interactive Timeline**: Comprehensive historical timeline from prehistoric period to present
- **Cultural Showcase**: Detailed information about 9+ major ethnic groups and their traditions
- **User Authentication**: Login and signup functionality with form validation
- **Smooth Animations**: Scroll-based animations for enhanced user experience
- **Contact Form**: Interactive contact form for user inquiries
- **Newsletter Subscription**: Email subscription feature for updates

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript (ES6+)**: Interactive features and form validation
- **Font Awesome**: Icon library for visual elements
- **LocalStorage**: Client-side data persistence for authentication

## 📁 Project Structure

```
ExploreNepal/
│
├── index.html                 # Homepage
│
├── HTML/                      # All HTML pages
│   ├── History.html
│   ├── Culture.html
│   ├── Pride.html
│   ├── about.html
│   ├── contact.html
│   ├── signup-login.html
│   └── [other pages...]
│
├── CSS/                       # Stylesheets
│   ├── Style.css             # Homepage styles
│   ├── history.css
│   ├── culture.css
│   ├── pride.css
│   ├── about.css
│   ├── contact.css
│   └── signup-login.css
│
├── JS/                        # JavaScript files
│   ├── auth.js               # Authentication logic
│   ├── login-signup-toggle.js
│   ├── scroll-animate.js
│   ├── windows-scroll.js
│   ├── email-button.js
│   └── send-message.js
│
└── IMAGE/                     # Images and assets
    ├── Logo/
    ├── BG_Img/
    ├── prides/
    └── culture/
```

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sushil-123/ExploreNepal.git
   ```

2. **Navigate to project directory**
   ```bash
   cd ExploreNepal
   ```

3. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

4. **Access the website**
   - Open your browser and go to `http://localhost:8000`

## 💻 Usage

### Navigation
- Use the navigation bar to explore different sections
- Click on cards to learn more about specific topics
- Scroll to trigger smooth animations

### User Features
- **Sign Up**: Create a new account with email and password
- **Login**: Access your account with credentials
- **Logout**: Click the logout button in navigation (appears after login)
- **Contact**: Fill out the contact form to send messages
- **Subscribe**: Enter email in footer to subscribe for updates

## 📄 Pages

### Main Pages
1. **Home** (`index.html`) - Landing page with overview
2. **History** - Complete timeline of Nepal's history
3. **Culture & Traditions** - Showcase of ethnic cultures
4. **Pride** - Nepal's national pride and achievements
5. **About** - Information about the website
6. **Contact** - Contact form and information
7. **Login/Signup** - User authentication

### Historical Periods
- Prehistoric Period
- Kirat Period
- Lichhavi Period
- Transitional Period
- Malla Period
- Unification Period
- Shah Monarchy
- Rana Period
- Democracy & Panchayat
- Multiparty Democracy
- Maoist Civil War
- Federal Republic

### Cultural Pages
- Brahmin & Chhetri Culture
- Newar Culture
- Tamang Culture
- Gurung Culture
- Magar Culture
- Rai & Limbu Culture
- Sherpa Culture
- Tharu Culture
- Madhesi Culture

## 🎨 Design Features

- **Color Scheme**: Red, blue, and gold (inspired by Nepali flag)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth scroll-based animations
- **Responsive Breakpoints**:
  - Desktop: 1200px+
  - Tablet: 768px - 1199px
  - Mobile: < 768px

## 🔐 Authentication

The website includes a simple authentication system using localStorage:
- Email validation with regex
- Password strength requirements (minimum 8 characters)
- Real-time form validation
- Session persistence

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Sushil Khadka**
- GitHub: [@Sushil-123](https://github.com/Sushil-123)

## 🙏 Acknowledgments

- Font Awesome for icons
- All contributors and supporters
- Nepal's rich cultural heritage for inspiration

## 📧 Contact

For any queries or suggestions, please use the contact form on the website or reach out through GitHub.

---

**Made with ❤️ for Nepal**

*Designed to promote the rich history, cultures, traditions & pride of Nepal.*
