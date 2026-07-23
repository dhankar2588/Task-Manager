# TaskMaster Pro - Professional Task Management System

A complete full-stack task management application built with modern web technologies.

## 🚀 Features

### Core Functionality
- ✅ **User Authentication** - Secure registration and login system
- ✅ **Task Management** - Create, read, update, delete tasks
- ✅ **Task Categories** - Organize tasks by work, personal, shopping, etc.
- ✅ **Priority Levels** - Low, medium, high, urgent priority settings
- ✅ **Due Dates** - Set and track task deadlines
- ✅ **Task Status** - Todo, in-progress, completed, cancelled
- ✅ **Subtasks** - Break down complex tasks into smaller steps
- ✅ **Comments** - Add notes and updates to tasks
- ✅ **Tags** - Label and organize tasks with custom tags

### Advanced Features
- 📊 **Analytics Dashboard** - Track productivity and completion rates
- 🔍 **Search & Filter** - Find tasks quickly with advanced filtering
- 📱 **Responsive Design** - Works perfectly on all devices
- 🌙 **Dark/Light Theme** - Toggle between themes
- 📈 **Progress Tracking** - Visual progress indicators
- 🎯 **Goal Setting** - Set and track task completion goals
- 📅 **Calendar View** - View tasks in calendar format
- 🔔 **Notifications** - Get notified about important tasks

### User Experience
- 🎨 **Modern UI** - Beautiful, intuitive interface
- ⚡ **Fast Performance** - Optimized for speed
- 🔄 **Real-time Updates** - Live data synchronization
- 📊 **Data Visualization** - Charts and graphs for insights
- 🎭 **Animations** - Smooth transitions and interactions
- 🔐 **Secure** - Industry-standard security practices

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **React Router** - Navigation
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Date-fns** - Date utilities

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Task Manager
   ```

2. **Install dependencies**
   ```bash
   # Run the installation script
   install.bat
   
   # Or install manually:
   npm install
   cd client && npm install
   ```

3. **Start MongoDB**
   Make sure MongoDB is running on your system

4. **Start the application**
   ```bash
   # Run the start script
   start.bat
   
   # Or start manually:
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

### MongoDB Setup
1. Install MongoDB Community Edition
2. Start MongoDB service
3. The application will automatically create the database and collections

## 📱 Usage

### Getting Started
1. **Register** a new account or **login** with existing credentials
2. **Create your first task** using the "New Task" button
3. **Organize tasks** with categories, priorities, and due dates
4. **Track progress** on the dashboard
5. **Analyze productivity** in the analytics section

### Demo Credentials
For testing purposes, you can use:
- Email: demo@taskmaster.com
- Password: demo123

### Task Management
- **Create Tasks**: Click "New Task" and fill in the details
- **Edit Tasks**: Click on any task to view and edit
- **Filter Tasks**: Use the filter options to find specific tasks
- **Search Tasks**: Use the search bar to find tasks by title or description
- **View Modes**: Switch between list, grid, and kanban views

### Dashboard Features
- **Overview Stats**: See total, completed, and pending tasks
- **Recent Tasks**: Quick access to recently updated tasks
- **Upcoming Tasks**: View tasks due soon
- **Productivity Charts**: Visual representation of your progress

## 🎨 Customization

### Themes
The application supports light and dark themes. Toggle using the theme switcher in the header.

### Categories
Default categories include:
- Work
- Personal
- Shopping
- Health
- Education
- Finance
- Other

### Priority Levels
- **Low**: Regular tasks
- **Medium**: Standard priority
- **High**: Important tasks
- **Urgent**: Critical tasks requiring immediate attention

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based authentication
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Prevents abuse and brute force attacks
- **CORS Protection**: Configured for secure cross-origin requests
- **Helmet Security**: Additional security headers

## 📊 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password
- `POST /api/auth/logout` - User logout

### Task Endpoints
- `GET /api/tasks` - Get all tasks (with filters)
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/comments` - Add comment
- `POST /api/tasks/:id/subtasks` - Add subtask

### User Endpoints
- `GET /api/users/dashboard` - Dashboard data
- `GET /api/users/analytics` - Analytics data
- `GET /api/users/profile` - User profile

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production MongoDB URI
3. Set strong JWT secret
4. Configure CORS for production domain

### Deployment Options
- **Heroku**: Ready for Heroku deployment
- **Vercel**: Frontend deployment
- **MongoDB Atlas**: Cloud database
- **DigitalOcean**: Full-stack deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for error messages
2. Ensure MongoDB is running
3. Verify all dependencies are installed
4. Check the network connection
5. Review the environment variables

## 🎯 Roadmap

### Upcoming Features
- [ ] Team collaboration
- [ ] File attachments
- [ ] Email notifications
- [ ] Mobile app
- [ ] Integration with third-party services
- [ ] Advanced reporting
- [ ] Time tracking
- [ ] Project management features

## 📞 Contact

For questions or support, please contact the development team.

---

**TaskMaster Pro** - Built with ❤️ for productivity enthusiasts
