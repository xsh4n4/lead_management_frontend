# Deployment Guide - Lead Management System

This guide provides step-by-step instructions for deploying the Lead Management System to production.

## 🚀 Quick Deployment Options

### Option 1: Using Manus Service Tools (Recommended)

The project is already configured for easy deployment using Manus service tools:

#### Backend Deployment
```bash
cd backend
# The backend is ready for deployment with Flask-compatible structure
# Use Manus service deployment tools
```

#### Frontend Deployment
```bash
cd frontend
pnpm run build
# The dist folder is ready for static deployment
# Use Manus frontend deployment tools
```

### Option 2: Manual Deployment

## 📋 Pre-deployment Checklist

- [ ] MongoDB database set up (MongoDB Atlas recommended)
- [ ] Environment variables configured
- [ ] Domain names ready (optional)
- [ ] SSL certificates (for HTTPS)
- [ ] Email service configured (SendGrid)
- [ ] SMS service configured (Twilio) - optional

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create database user
4. Whitelist IP addresses (0.0.0.0/0 for all IPs)
5. Get connection string
6. Update `MONGODB_URI` in environment variables

### Local MongoDB
```bash
# Install MongoDB
sudo apt-get install mongodb

# Start MongoDB service
sudo systemctl start mongodb
sudo systemctl enable mongodb

# Connection string
MONGODB_URI=mongodb://localhost:27017/lead_management_system
```

## 🔧 Environment Configuration

### Backend Environment Variables (.env)
```env
# Production Configuration
NODE_ENV=production
PORT=5000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lead_management_system

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_key_here_min_32_chars
JWT_EXPIRE=30d

# Client URL (Frontend URL)
CLIENT_URL=https://your-frontend-domain.com

# Email Configuration (SendGrid)
SENDGRID_API_KEY=SG.your_sendgrid_api_key_here
FROM_EMAIL=noreply@yourdomain.com

# SMS Configuration (Twilio) - Optional
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Security
BCRYPT_SALT_ROUNDS=12
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend Environment Variables (.env)
```env
# Production API URL
VITE_API_URL=https://your-backend-domain.com/api

# App Configuration
VITE_APP_NAME=Lead Management System
VITE_APP_VERSION=1.0.0
```

## 🌐 Backend Deployment

### Option 1: Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create Heroku app
heroku create your-lms-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_connection_string
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set CLIENT_URL=https://your-frontend-domain.com

# Deploy
git add .
git commit -m "Deploy to Heroku"
git push heroku main
```

### Option 2: Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up
```

### Option 3: DigitalOcean App Platform
1. Connect your GitHub repository
2. Select the backend folder
3. Configure environment variables
4. Deploy

### Option 4: AWS EC2
```bash
# Connect to EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone repository
git clone your-repository-url
cd lead-management-system/backend

# Install dependencies
npm install --production

# Create .env file
nano .env
# Add your production environment variables

# Start with PM2
pm2 start server.js --name "lms-backend"
pm2 startup
pm2 save

# Configure Nginx (optional)
sudo apt-get install nginx
# Configure reverse proxy
```

## 🎨 Frontend Deployment

### Build for Production
```bash
cd frontend
pnpm install
pnpm run build
```

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables in Vercel dashboard
# VITE_API_URL=https://your-backend-domain.com/api
```

### Option 2: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod --dir=dist

# Set environment variables in Netlify dashboard
```

### Option 3: AWS S3 + CloudFront
```bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Sync to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

## 🔒 Security Configuration

### SSL/HTTPS Setup
- Use Let's Encrypt for free SSL certificates
- Configure HTTPS redirects
- Update CORS settings for HTTPS

### Environment Security
- Never commit .env files
- Use strong JWT secrets (minimum 32 characters)
- Enable rate limiting in production
- Configure proper CORS origins

### Database Security
- Use MongoDB Atlas with IP whitelisting
- Create database users with minimal permissions
- Enable MongoDB authentication
- Regular database backups

## 📊 Monitoring & Logging

### Application Monitoring
```bash
# Install monitoring tools
npm install --save express-winston winston

# Add to server.js
const winston = require('winston');
const expressWinston = require('express-winston');

app.use(expressWinston.logger({
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/app.log' })
  ],
  format: winston.format.combine(
    winston.format.colorize(),
    winston.format.json()
  )
}));
```

### Health Check Endpoint
```javascript
// Add to server.js
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    - name: Install dependencies
      run: |
        cd backend
        npm install
    - name: Run tests
      run: |
        cd backend
        npm test
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "your-lms-backend"
        heroku_email: "your-email@example.com"
        appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    - name: Install dependencies
      run: |
        cd frontend
        npm install
    - name: Build
      run: |
        cd frontend
        npm run build
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID}}
        vercel-project-id: ${{ secrets.PROJECT_ID}}
        working-directory: ./frontend
```

## 🧪 Production Testing

### Backend Testing
```bash
# Test API endpoints
curl https://your-backend-domain.com/health
curl https://your-backend-domain.com/api/auth/test

# Load testing with Artillery
npm install -g artillery
artillery quick --count 10 --num 5 https://your-backend-domain.com/api/leads
```

### Frontend Testing
```bash
# Test frontend
curl https://your-frontend-domain.com
# Check browser console for errors
# Test all major user flows
```

## 📈 Performance Optimization

### Backend Optimizations
- Enable gzip compression
- Implement caching strategies
- Database indexing
- Connection pooling
- Rate limiting

### Frontend Optimizations
- Code splitting
- Lazy loading
- Image optimization
- CDN usage
- Bundle analysis

## 🔧 Maintenance

### Regular Tasks
- [ ] Monitor application logs
- [ ] Check database performance
- [ ] Update dependencies
- [ ] Backup database
- [ ] Monitor SSL certificate expiry
- [ ] Review security logs

### Backup Strategy
```bash
# MongoDB backup
mongodump --uri="your_mongodb_connection_string" --out=backup/$(date +%Y%m%d)

# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="$MONGODB_URI" --out="backups/backup_$DATE"
# Upload to cloud storage
```

## 🆘 Troubleshooting

### Common Issues

#### Backend Issues
- **Database connection failed**: Check MongoDB URI and network access
- **JWT errors**: Verify JWT_SECRET is set correctly
- **CORS errors**: Update CLIENT_URL and CORS configuration
- **File upload issues**: Check upload directory permissions

#### Frontend Issues
- **API connection failed**: Verify VITE_API_URL is correct
- **Build failures**: Check for TypeScript errors and missing dependencies
- **Routing issues**: Verify React Router configuration

### Debug Commands
```bash
# Backend debugging
NODE_ENV=development npm run dev
DEBUG=* npm run dev

# Frontend debugging
npm run dev
npm run build -- --debug
```

## 📞 Support

For deployment support:
- Check application logs
- Review environment variables
- Test database connectivity
- Verify API endpoints
- Contact development team

---

🎉 **Congratulations!** Your Lead Management System is now deployed and ready for production use!

