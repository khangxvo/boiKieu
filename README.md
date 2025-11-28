# 🔮 Bói Kiều - Fortune Telling with The Tale of Kiều

A beautiful fortune-telling web application that provides wisdom and insights through verses from **Truyện Kiều** (The Tale of Kiều), Vietnam's most celebrated literary masterpiece by Nguyễn Du.

## ✨ Features

- **AI-Powered Fortune Readings**: Uses Claude AI to interpret questions through consecutive verses from Truyện Kiều
- **4 Consecutive Poem Lines**: Authentic fortune-telling using 4 sequential verses from the complete poem
- **Vietnamese Cultural Design**: Clean, elegant interface with Vietnamese aesthetic elements
- **Real-time Chat Interface**: Interactive chat experience with smooth animations
- **Vietnamese Fortune Telling**: All readings provided in Vietnamese for cultural authenticity
- **Session Persistence**: Chat history maintained during the session
- **Mobile Responsive**: Works beautifully on all device sizes
- **Loading States**: Visual feedback while consulting the oracle
- **Error Handling**: Graceful error messages and recovery

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

### Installation in 5 Minutes

1. **Install Dependencies**
   ```bash
   npm run install:all
   ```

   Or manually:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Get Your Anthropic API Key**
   - Go to [https://console.anthropic.com/](https://console.anthropic.com/)
   - Sign up or log in
   - Navigate to API Keys section
   - Create a new API key
   - Copy the key (it starts with `sk-ant-`)

3. **Configure Environment Variables**
   ```bash
   cd backend
   cp .env.example .env
   ```

   Edit `backend/.env` and add your API key:
   ```env
   ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
   PORT=3001
   ```

4. **Run the Application**

   **Terminal 1 - Backend:**
   ```bash
   npm run dev:backend
   ```

   **Terminal 2 - Frontend:**
   ```bash
   npm run dev:frontend
   ```

5. **Open Your Browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
boiKieu/
├── README.md                      # This file
├── package.json                   # Root package.json for convenience scripts
├── .gitignore                     # Git ignore rules
│
├── backend/                       # Node.js/Express API Server
│   ├── src/
│   │   ├── server.ts             # Main server with Claude AI integration
│   │   └── kieu_poem.ts          # Complete Truyện Kiều poem dictionary (3,254 lines)
│   ├── package.json              # Backend dependencies
│   ├── tsconfig.json             # TypeScript configuration
│   ├── .env.example              # Environment variables template
│   └── .gitignore               # Backend-specific ignores
│
└── frontend/                     # React/TypeScript SPA
    ├── public/
    │   └── vite.svg             # Favicon
    ├── src/
    │   ├── components/
    │   │   ├── Header.tsx       # App header with title and clear button
    │   │   ├── ChatMessage.tsx  # Individual message bubble component
    │   │   ├── ChatInput.tsx    # Input box with send button
    │   │   └── TypingIndicator.tsx  # Loading animation
    │   ├── App.tsx              # Main application component
    │   ├── main.tsx             # React entry point
    │   ├── types.ts             # TypeScript type definitions
    │   └── index.css            # Global styles with Tailwind
    ├── index.html               # HTML template
    ├── package.json             # Frontend dependencies
    ├── tsconfig.json            # TypeScript config
    ├── vite.config.ts           # Vite bundler configuration
    ├── tailwind.config.js       # Tailwind CSS configuration
    └── postcss.config.js        # PostCSS configuration
```

## 💻 Technology Stack

### Backend
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **AI Integration**: Anthropic Claude API (@anthropic-ai/sdk)
- **CORS**: Enabled for frontend communication
- **Environment**: dotenv for configuration

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (fast, modern bundler)
- **Styling**: Tailwind CSS with custom Vietnamese theme
- **Font**: Crimson Text (Google Fonts)
- **Dev Server**: Hot module replacement with proxy to backend

## 🔮 How the Fortune Telling Works

1. **User asks a question** → Sent to backend API
2. **Backend randomly selects** → 4 consecutive lines from the Truyện Kiều poem (3,254 lines total)
3. **Lines are formatted** → With line numbers (e.g., "1. Trăm năm trong cõi người ta,")
4. **AI receives** → User question + 4 consecutive poem lines
5. **AI responds** → Vietnamese fortune reading interpreting those 4 lines
6. **Frontend displays** → The fortune reading in a beautiful chat interface

### Example Output

```
Xin chào! Hãy để tôi xem số mệnh của bạn qua Truyện Kiều.

Các câu thơ đã chọn:
1. Trăm năm trong cõi người ta,
2. Chữ tài chữ mệnh khéo là ghét nhau.
3. Trải qua một cuộc bể dâu,
4. Những điều trông thấy mà đau đớn lòng.

[AI interpretation in Vietnamese...]
```

## 📡 API Endpoints

### POST /api/fortune
**Request:**
```json
{
  "message": "User's question",
  "language": "vi"
}
```

**Response:**
```json
{
  "fortune": "AI-generated fortune reading in Vietnamese",
  "poemLines": {
    "startLine": 42,
    "lines": [
      "Line text 1",
      "Line text 2",
      "Line text 3",
      "Line text 4"
    ]
  }
}
```

### GET /api/health
Health check endpoint
```json
{ "status": "ok", "message": "Bói Kiều API is running" }
```

## 🛠️ Development

### Backend Scripts
- `npm run dev` - Start development server with hot reload (nodemon)
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Run production build
- `npm run type-check` - Check TypeScript types

### Frontend Scripts
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Lint code with ESLint

### Root Scripts (Convenience)
- `npm run install:all` - Install all dependencies
- `npm run dev:backend` - Start backend in dev mode
- `npm run dev:frontend` - Start frontend in dev mode
- `npm run build:all` - Build both apps for production

## 📦 Building for Production

### Backend
```bash
cd backend
npm run build
npm start
```
The compiled JavaScript will be in `backend/dist/`

### Frontend
```bash
cd frontend
npm run build
```
The production build will be in `frontend/dist/`

## 🚢 Deployment to AWS

### Option 1: AWS Amplify + Elastic Beanstalk (Recommended)

**Frontend (AWS Amplify):**
1. Push your code to GitHub
2. Go to AWS Amplify console
3. Click "New app" → "Host web app"
4. Connect your GitHub repository
5. Set build settings:
   - Build command: `cd frontend && npm run build`
   - Base directory: `frontend`
   - Output directory: `dist`
6. Deploy

**Backend (Elastic Beanstalk):**
1. Install AWS EB CLI: `pip install awsebcli`
2. Initialize EB in backend directory:
   ```bash
   cd backend
   eb init -p node.js boi-kieu-api
   ```
3. Create environment and deploy:
   ```bash
   eb create boi-kieu-production
   eb setenv ANTHROPIC_API_KEY=your-key-here
   eb deploy
   ```
4. Get the backend URL and update frontend environment variable

**Update Frontend API URL:**
```bash
# In Amplify console, add environment variable:
VITE_API_URL=https://your-eb-url.elasticbeanstalk.com/api
```

### Option 2: S3 + CloudFront + ECS Fargate

**Frontend (S3 + CloudFront):**
1. Create S3 bucket for static hosting
2. Build and upload frontend:
   ```bash
   cd frontend
   npm run build
   aws s3 sync dist/ s3://your-bucket-name
   ```
3. Set up CloudFront distribution pointing to S3 bucket
4. Configure custom domain (optional)

**Backend (ECS Fargate):**
1. Create Dockerfile in backend directory
2. Push image to ECR
3. Create ECS cluster and task definition
4. Deploy to Fargate
5. Set environment variables in task definition

### Option 3: Single EC2 Instance (Detailed Guide)

This guide walks you through deploying both frontend and backend on a single EC2 instance using Nginx as a reverse proxy.

#### Prerequisites
- AWS account
- Basic knowledge of SSH and terminal commands
- Your Anthropic API key

#### Step 1: Launch EC2 Instance

1. Log into AWS Console → EC2 → Launch Instance
2. Choose **Ubuntu Server 22.04 LTS** (recommended)
3. Instance type: **t3.small** or larger (t3.small has 2GB RAM, suitable for this app)
4. Create or select a key pair for SSH access
5. Security Group - Allow these ports:
   - **SSH (22)**: Your IP only
   - **HTTP (80)**: Anywhere (0.0.0.0/0)
   - **HTTPS (443)**: Anywhere (0.0.0.0/0) - if using SSL
6. Configure storage: 20GB GP3 (should be sufficient)
7. Launch instance and note the **Public IP address**

#### Step 2: Connect to Your EC2 Instance

```bash
# SSH into your instance
ssh -i /path/to/your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP

# Update system packages
sudo apt update && sudo apt upgrade -y
```

#### Step 3: Install Node.js

```bash
# Install Node.js 20.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

#### Step 4: Install Nginx

```bash
# Install Nginx
sudo apt install -y nginx

# Start and enable Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Verify Nginx is running
sudo systemctl status nginx
```

#### Step 5: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Verify installation
pm2 --version
```

#### Step 6: Clone and Build Your Application

```bash
# Create app directory
sudo mkdir -p /var/www/boi-kieu
sudo chown -R ubuntu:ubuntu /var/www/boi-kieu
cd /var/www/boi-kieu

# Clone your repository (replace with your repo URL)
git clone https://github.com/yourusername/boiKieu.git .

# Or upload files using SCP from your local machine:
# scp -i your-key.pem -r /path/to/boiKieu ubuntu@YOUR_EC2_IP:/var/www/boi-kieu/
```

#### Step 7: Configure Environment Variables

```bash
# Create backend .env file
cd /var/www/boi-kieu/backend
cat > .env << EOF
ANTHROPIC_API_KEY=sk-ant-your-actual-api-key-here
PORT=3001
NODE_ENV=production
EOF

# Secure the .env file
chmod 600 .env
```

#### Step 8: Build Backend

```bash
# Install backend dependencies and build
cd /var/www/boi-kieu/backend
npm install --production=false
npm run build

# Verify build
ls -la dist/  # Should see server.js and kieu_poem.js
```

#### Step 9: Build Frontend

```bash
# Install frontend dependencies
cd /var/www/boi-kieu/frontend
npm install

# Build for production
npm run build

# Verify build
ls -la dist/  # Should see index.html, assets/, etc.
```

#### Step 10: Start Backend with PM2

```bash
cd /var/www/boi-kieu/backend

# Start the backend server
pm2 start dist/server.js --name boi-kieu-api

# Save PM2 configuration
pm2 save

# Set PM2 to start on system boot
pm2 startup systemd
# Copy and run the command that PM2 outputs

# Check status
pm2 status
pm2 logs boi-kieu-api  # View logs (Ctrl+C to exit)
```

#### Step 11: Configure Nginx

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/boi-kieu
```

Paste this configuration:

```nginx
server {
    listen 80;
    server_name YOUR_EC2_PUBLIC_IP;  # Replace with your IP or domain

    # Root directory for frontend
    root /var/www/boi-kieu/frontend/dist;
    index index.html;

    # Frontend - serve static files
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Backend API - proxy to Node.js
    location /api/ {
        proxy_pass http://localhost:3001/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeouts for AI responses
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript
               application/x-javascript application/xml+rss
               application/javascript application/json;
}
```

Save and exit (Ctrl+X, Y, Enter)

```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/boi-kieu /etc/nginx/sites-enabled/

# Remove default site (optional)
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

#### Step 12: Test Your Deployment

```bash
# Check backend is running
pm2 status

# Check Nginx is running
sudo systemctl status nginx

# Test API endpoint
curl http://localhost:3001/api/health
# Should return: {"status":"ok","message":"Bói Kiều API is running"}
```

Open your browser and visit: `http://YOUR_EC2_PUBLIC_IP`

You should see your Bói Kiều application running!

#### Step 13: Set Up SSL with Let's Encrypt (Optional but Recommended)

If you have a domain name pointed to your EC2 instance:

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL certificate (replace with your domain)
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow the prompts
# Certbot will automatically configure Nginx for HTTPS

# Test auto-renewal
sudo certbot renew --dry-run
```

#### Maintenance Commands

```bash
# View backend logs
pm2 logs boi-kieu-api

# Restart backend
pm2 restart boi-kieu-api

# Stop backend
pm2 stop boi-kieu-api

# Monitor backend
pm2 monit

# Restart Nginx
sudo systemctl restart nginx

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# Update application
cd /var/www/boi-kieu
git pull
cd backend && npm install && npm run build
cd ../frontend && npm install && npm run build
pm2 restart boi-kieu-api
sudo systemctl reload nginx
```

#### Troubleshooting

**Issue: Cannot connect to EC2 instance**
- Check Security Group allows port 80 (HTTP)
- Verify EC2 instance is running
- Check you're using the correct Public IP

**Issue: 502 Bad Gateway**
- Backend may not be running: `pm2 status`
- Check backend logs: `pm2 logs boi-kieu-api`
- Verify port 3001 is correct: `sudo netstat -tlnp | grep 3001`

**Issue: Frontend loads but API fails**
- Check Nginx configuration: `sudo nginx -t`
- Check backend is running: `curl http://localhost:3001/api/health`
- Check Nginx error logs: `sudo tail -f /var/log/nginx/error.log`

**Issue: Out of memory**
- Upgrade to larger instance (t3.medium)
- Or add swap space:
  ```bash
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
  ```

#### Cost Estimate

**AWS Costs (US-East-1):**
- t3.small instance: ~$15/month (running 24/7)
- 20GB storage: ~$2/month
- Data transfer: ~$1-5/month (depends on traffic)
- **Total: ~$18-22/month**

**Additional Costs:**
- Anthropic API usage: Pay-per-use based on requests
- Domain name: ~$10-15/year (optional)

#### Security Best Practices

1. **Keep system updated:**
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

2. **Enable firewall:**
   ```bash
   sudo ufw allow 22/tcp
   sudo ufw allow 80/tcp
   sudo ufw allow 443/tcp
   sudo ufw enable
   ```

3. **Secure SSH:**
   - Disable password authentication
   - Use SSH keys only
   - Change default SSH port (optional)

4. **Monitor logs regularly:**
   ```bash
   pm2 logs
   sudo tail -f /var/log/nginx/access.log
   ```

5. **Set up automatic backups**
   - Use AWS snapshots for EBS volumes
   - Or use a backup script for application files

6. **Rate limiting** (add to Nginx):
   ```nginx
   limit_req_zone $binary_remote_addr zone=api_limit:10m rate=10r/s;

   location /api/ {
       limit_req zone=api_limit burst=20 nodelay;
       # ... rest of proxy config
   }
   ```

### Environment Variables for Production

**Backend:**
- `ANTHROPIC_API_KEY` - Your Anthropic API key (required)
- `PORT` - Server port (optional, defaults to 3001)

**Frontend:**
- `VITE_API_URL` - Backend API URL (e.g., `https://api.yourdomain.com/api`)

## 🎨 Customization

### Adding Complete Poem Lines

The system uses a poem dictionary in [backend/src/kieu_poem.ts](backend/src/kieu_poem.ts). To add the complete 3,254 lines:

```typescript
export const KIEU_POEM: { [key: string]: string } = {
  "1": "Trăm năm trong cõi người ta,",
  "2": "Chữ tài chữ mệnh khéo là ghét nhau.",
  // ... add all 3,254 lines
  "3254": "..."
};
```

**Note**: The poem needs at least 4 lines to function. Add more lines for better variety in fortune readings.

### Styling and Colors

The app uses Tailwind CSS with custom Vietnamese-inspired colors in [frontend/tailwind.config.js](frontend/tailwind.config.js):

```javascript
colors: {
  'viet-red': '#DA251D',
  'viet-gold': '#FFD700',
  'silk': '#F5E6D3',
  'bamboo': '#8B7355',
}
```

### Changing AI Behavior

Edit the system prompt in [backend/src/server.ts](backend/src/server.ts) to adjust how the AI interprets questions and provides readings.

## 🔒 Security Notes

- Never commit your `.env` file to version control
- Always use environment variables for API keys
- In production, implement rate limiting to prevent API abuse
- Consider adding authentication if needed
- Use HTTPS in production
- Restrict CORS origins in production

## 💡 Tips

- Press Enter to send messages, Shift+Enter for new lines
- Chat history is maintained during your session
- Use the "Xóa cuộc trò chuyện" button to start fresh
- The backend runs on port 3001
- The frontend runs on port 3000 and proxies API requests

### Try These Questions

- "Vận mệnh của tôi thế nào?"
- "Tôi có nên nhận cơ hội mới này không?"
- "Tình duyên của tôi ra sao?"
- "Sự nghiệp của tôi sẽ như thế nào?"
- "Tôi đang đối mặt với quyết định khó khăn, nên làm gì?"

## ❌ Troubleshooting

### Backend Issues

**Error: "ANTHROPIC_API_KEY is not set"**
- Solution: Check `.env` file exists in backend directory and has correct key

**Error: Port 3001 already in use**
- Solution: Change PORT in `.env` or kill process: `lsof -ti:3001 | xargs kill`

**Error: 401 Unauthorized from Anthropic API**
- Solution: Verify API key is valid and has sufficient credits

### Frontend Issues

**Error: API calls fail (CORS)**
- Solution: Ensure backend is running on port 3001
- Check Vite proxy configuration in `vite.config.ts`

**Error: Blank page**
- Solution: Check browser console for errors
- Verify all npm packages are installed

**Error: Cannot connect to backend**
- Solution: Make sure both servers are running
- Check that frontend proxy points to correct backend URL

### API Issues

**Error: Slow responses**
- Normal for AI generation (3-10 seconds)
- Consider adding longer timeout for complex questions

## 📖 About Truyện Kiều

**The Tale of Kiều** (Truyện Kiều) is a 3,254-line Vietnamese epic poem written by Nguyễn Du (1765-1820). It is considered the most significant work of Vietnamese literature and tells the tragic story of Thúy Kiều, a talented young woman who sacrifices herself to save her family.

The poem explores themes of:
- Fate and destiny (Số phận và định mệnh)
- Talent versus fortune (Tài và mệnh)
- Loyalty and sacrifice (Lòng trung thành và hy sinh)
- Love and human nature (Tình yêu và bản chất con người)
- Social justice and morality (Công lý xã hội và đạo đức)

## 🎯 Future Enhancements

### High Priority
- [ ] Complete poem addition (all 3,254 lines)
- [ ] Rate limiting for API endpoints
- [ ] Better error messages
- [ ] Display poem lines in frontend UI

### Medium Priority
- [ ] Language toggle (Vietnamese/English interface)
- [ ] Save favorite readings to localStorage
- [ ] Export readings as images
- [ ] Share on social media
- [ ] Voice input support

### Low Priority
- [ ] User authentication
- [ ] Database for reading history
- [ ] Multiple AI model support (Gemini, GPT)
- [ ] Admin panel to add/edit verses
- [ ] Analytics dashboard

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more verses from Truyện Kiều
- Improve the UI/UX
- Add new features (language selection, voice input, etc.)
- Fix bugs or improve performance
- Improve documentation

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- **Nguyễn Du** for the timeless masterpiece Truyện Kiều
- **Anthropic** for the Claude API
- **The Vietnamese literary community** for preserving this cultural treasure
- All contributors to this project

## 💬 Support

If you encounter any issues:
1. Check that your API key is correctly set in `backend/.env`
2. Ensure both backend and frontend servers are running
3. Check the browser console for errors
4. Verify network requests in browser DevTools
5. Look at backend console logs for detailed error messages

---

**Version**: 1.0.0
**Last Updated**: 2025
**Status**: ✅ Code ready, ⏳ Awaiting complete poem data

Made with ❤️ for Vietnamese culture and literature
