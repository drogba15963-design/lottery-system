# การ Deploy ระบบหวยออนไลน์

## ตัวเลือกการ Deploy

### 1. Vercel (แนะนำ)
```bash
# ติดตั้ง Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 2. Netlify
```bash
# Build โปรเจค
npm run build

# อัปโหลดโฟลเดอร์ build ไปยัง Netlify
```

### 3. GitHub Pages
```bash
# เพิ่ม homepage ใน package.json
"homepage": "https://username.github.io/repo-name"

# ติดตั้ง gh-pages
npm install --save-dev gh-pages

# เพิ่ม scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

### 4. Firebase Hosting
```bash
# ติดตั้ง Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Build และ Deploy
npm run build
firebase deploy
```

## การตั้งค่าสำหรับ Production

### 1. Environment Variables
สร้างไฟล์ `.env.production`:
```env
REACT_APP_API_URL=https://your-api-domain.com
REACT_APP_ENVIRONMENT=production
```

### 2. Build Optimization
```bash
# Build สำหรับ production
npm run build

# ตรวจสอบขนาดไฟล์
npm install -g serve
serve -s build
```

### 3. Performance Monitoring
- เปิดใช้งาน Web Vitals
- ตรวจสอบ Lighthouse Score
- ใช้ Bundle Analyzer

## การตั้งค่า Domain

### 1. Custom Domain
- ตั้งค่า DNS records
- ใช้ SSL certificate
- ตั้งค่า redirects

### 2. CDN
- Cloudflare
- AWS CloudFront
- Google Cloud CDN

## การ Backup และ Recovery

### 1. Database Backup
- ตั้งค่า automated backups
- เก็บ backup หลายเวอร์ชัน
- ทดสอบการ restore

### 2. Code Backup
- ใช้ Git repository
- ตั้งค่า branch protection
- Automated testing

## การ Monitor และ Maintenance

### 1. Uptime Monitoring
- UptimeRobot
- Pingdom
- StatusCake

### 2. Error Tracking
- Sentry
- LogRocket
- Bugsnag

### 3. Performance Monitoring
- Google Analytics
- Hotjar
- FullStory

## การ Update และ Deployment

### 1. Automated Deployment
- GitHub Actions
- GitLab CI/CD
- CircleCI

### 2. Blue-Green Deployment
- Zero-downtime updates
- Rollback capability
- Health checks

## Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] CORS settings
- [ ] Rate limiting
- [ ] Input validation
- [ ] SQL injection protection
- [ ] XSS protection
- [ ] CSRF protection

## Performance Checklist

- [ ] Code splitting
- [ ] Lazy loading
- [ ] Image optimization
- [ ] Caching strategy
- [ ] Bundle optimization
- [ ] CDN configuration
- [ ] Gzip compression
- [ ] Minification
