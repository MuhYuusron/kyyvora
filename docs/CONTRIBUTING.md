# Contributing to Kyyvora Website

Terima kasih atas minat Anda untuk berkontribusi pada project Kyyvora Website! 🎉

## 📋 Code of Conduct

- Bersikap profesional dan menghormati sesama kontributor
- Gunakan bahasa yang sopan dan konstruktif
- Fokus pada solusi, bukan masalah pribadi

## 🚀 How to Contribute

### 1. Setup Development Environment

```bash
# Clone repository
git clone <repository-url>
cd kyyvora-website

# Install dependencies
npm install

# Start development server
npm start
```

### 2. Making Changes

1. **Create a branch** untuk fitur atau perbaikan
   ```bash
   git checkout -b feature/nama-fitur
   # atau
   git checkout -b fix/nama-bug
   ```

2. **Make your changes** dengan mengikuti coding standards

3. **Test your changes** secara menyeluruh
   ```bash
   npm test
   npm run build  # Pastikan build berhasil
   ```

4. **Commit your changes** dengan pesan yang jelas
   ```bash
   git add .
   git commit -m "feat: menambahkan fitur X"
   # atau
   git commit -m "fix: memperbaiki bug Y"
   ```

## 📝 Commit Message Guidelines

Gunakan format konvensional:

- `feat:` - Fitur baru
- `fix:` - Perbaikan bug
- `docs:` - Perubahan dokumentasi
- `style:` - Formatting, missing semi colons, etc
- `refactor:` - Refactoring code
- `test:` - Menambah atau update tests
- `chore:` - Update build tasks, package manager configs, etc

**Contoh:**
```
feat: add dark mode toggle
fix: resolve navbar responsive issue on mobile
docs: update README with new setup instructions
style: format code with prettier
```

## 🎨 Coding Standards

### JavaScript/React

- Gunakan **functional components** dan **hooks**
- Follow **React best practices**
- Use **destructuring** untuk props
- Gunakan **camelCase** untuk variabel dan fungsi
- Gunakan **PascalCase** untuk component names

**Contoh:**
```javascript
// ✅ Good
const MyComponent = ({ title, description }) => {
  const [isActive, setIsActive] = useState(false);
  
  return (
    <div className="my-component">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

// ❌ Bad
const mycomponent = (props) => {
  const [IsActive, SetIsActive] = useState(false);
  
  return (
    <div className="my-component">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </div>
  );
};
```

### CSS

- Gunakan **BEM naming convention** atau naming yang konsisten
- Gunakan **CSS variables** untuk warna dan spacing
- **Mobile-first** approach untuk responsive design
- Gunakan **rem/em** daripada px untuk font sizes

**Contoh:**
```css
/* ✅ Good */
.hero {
  padding: 2rem;
}

.hero__title {
  font-size: 2.5rem;
  color: var(--primary-color);
}

.hero__title--highlighted {
  color: var(--accent-color);
}

/* ❌ Bad */
.herotitle {
  padding: 20px;
  font-size: 25px;
}
```

## 📁 File Organization

- Components di `src/components/`
- Pages di `src/pages/`
- Context/State management di `src/context/`
- CSS files dengan nama yang sama dengan component
- Assets di `public/assets/`

## 🧪 Testing

- Test semua fitur baru
- Pastikan tidak ada console errors
- Test di multiple browsers (Chrome, Firefox, Safari)
- Test responsive design di berbagai ukuran layar
- Test accessibility dengan screen readers

## 🐛 Reporting Bugs

Saat melaporkan bug, include:

1. **Description** - Jelaskan bug dengan detail
2. **Steps to Reproduce** - Langkah-langkah untuk reproduce bug
3. **Expected Behavior** - Apa yang seharusnya terjadi
4. **Actual Behavior** - Apa yang sebenarnya terjadi
5. **Screenshots** - Jika applicable
6. **Environment** - Browser, OS, screen size

## 💡 Suggesting Features

Feature requests are welcome! Jelaskan:

1. **Problem** - Masalah apa yang fitur ini selesaikan
2. **Solution** - Bagaimana fitur ini bekerja
3. **Alternatives** - Alternatif yang sudah dipertimbangkan
4. **Additional Context** - Mockups, examples, etc.

## 🔍 Code Review Process

1. All changes akan di-review sebelum merge
2. Pastikan code passes all checks
3. Address feedback dan suggestions
4. Setelah approved, changes akan di-merge

## 📚 Resources

- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [MDN Web Docs](https://developer.mozilla.org/)

## ❓ Questions?

Jika ada pertanyaan, feel free to:
- Open an issue
- Contact: info@kyyvora.com

---

Happy Coding! 🚀

© 2024 KYYVORA
