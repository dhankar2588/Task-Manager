// Simple in-memory database for testing when MongoDB is not available
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class MemoryDB {
  constructor() {
    this.users = new Map();
    this.tasks = new Map();
    this.userIdCounter = 1;
    this.taskIdCounter = 1;
    
    // Create a demo user
    this.createDemoUser();
  }

  async createDemoUser() {
    // Clear any existing demo user first
    this.users.delete('demo@taskmaster.com');
    
    const hashedPassword = await bcrypt.hash('demo123', 10);
    const demoUser = {
      _id: 'demo-user-id',
      name: 'Demo User',
      email: 'demo@taskmaster.com',
      password: hashedPassword,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoUser&backgroundColor=b6e3f4&clothesColor=262e33&eyebrowType=default&eyeType=happy&facialHairColor=auburn&facialHairType=blank&hairColor=auburn&hatColor=black&mouthType=smile&skinColor=light&topType=shortHairShortFlat',
      role: 'user',
      isActive: true,
      lastLogin: new Date(),
      preferences: {
        theme: 'light',
        notifications: true,
        defaultView: 'list'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.users.set(demoUser.email, demoUser);
    console.log('✅ Demo user created: demo@taskmaster.com / demo123');
    
    // Create some sample tasks
    this.createSampleTasks();
  }

  createSampleTasks() {
    const sampleTasks = [
      {
        title: 'Complete project proposal',
        description: 'Finish the quarterly project proposal for the new client',
        status: 'in-progress',
        priority: 'high',
        category: 'work',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        assignedTo: 'demo-user-id',
        createdBy: 'demo-user-id',
        tags: ['proposal', 'client', 'urgent'],
        estimatedTime: 8
      },
      {
        title: 'Buy groceries',
        description: 'Weekly grocery shopping - milk, bread, fruits, vegetables',
        status: 'todo',
        priority: 'medium',
        category: 'personal',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // tomorrow
        assignedTo: 'demo-user-id',
        createdBy: 'demo-user-id',
        tags: ['shopping', 'weekly'],
        estimatedTime: 2
      },
      {
        title: 'Schedule dentist appointment',
        description: 'Call dentist office to schedule routine checkup',
        status: 'todo',
        priority: 'low',
        category: 'health',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        assignedTo: 'demo-user-id',
        createdBy: 'demo-user-id',
        tags: ['health', 'appointment'],
        estimatedTime: 1
      },
      {
        title: 'Review team performance',
        description: 'Conduct quarterly performance reviews for team members',
        status: 'completed',
        priority: 'high',
        category: 'work',
        dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // completed yesterday
        assignedTo: 'demo-user-id',
        createdBy: 'demo-user-id',
        tags: ['performance', 'team', 'quarterly'],
        estimatedTime: 6,
        actualTime: 5
      },
      {
        title: 'Update personal website',
        description: 'Add new portfolio projects and update resume section',
        status: 'in-progress',
        priority: 'medium',
        category: 'personal',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        assignedTo: 'demo-user-id',
        createdBy: 'demo-user-id',
        tags: ['website', 'portfolio', 'personal'],
        estimatedTime: 4
      }
    ];

    sampleTasks.forEach((taskData, index) => {
      const task = {
        _id: `task-${index + 1}`,
        ...taskData,
        createdAt: new Date(Date.now() - (5 - index) * 24 * 60 * 60 * 1000), // spread over last 5 days
        updatedAt: new Date(),
        subtasks: [],
        comments: []
      };
      
      this.tasks.set(task._id, task);
      this.taskIdCounter = Math.max(this.taskIdCounter, index + 2);
    });

    console.log(`✅ Created ${sampleTasks.length} sample tasks`);
  }

  // User methods
  async findUserByEmail(email) {
    return this.users.get(email) || null;
  }

  async findUserById(id) {
    for (const user of this.users.values()) {
      if (user._id === id) {
        return user;
      }
    }
    return null;
  }

  async createUser(userData) {
    const { name, email, password } = userData;
    
    // Check if user exists
    if (this.users.has(email)) {
      throw new Error('User already exists with this email');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = {
      _id: `user-${this.userIdCounter++}`,
      name,
      email,
      password: hashedPassword,
      avatar: 'https://via.placeholder.com/150x150.png?text=User',
      role: 'user',
      isActive: true,
      lastLogin: new Date(),
      preferences: {
        theme: 'light',
        notifications: true,
        defaultView: 'list'
      },
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.users.set(email, newUser);
    return newUser;
  }

  async validatePassword(user, password) {
    return await bcrypt.compare(password, user.password);
  }

  generateJWT(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'fallback-secret', {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    });
  }

  async updateUser(userId, updateData) {
    for (let [email, user] of this.users) {
      if (user._id === userId) {
        const updatedUser = {
          ...user,
          ...updateData,
          updatedAt: new Date()
        };
        this.users.set(email, updatedUser);
        return updatedUser;
      }
    }
    return null;
  }

  async updateUserPassword(userId, newPassword) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    for (let [email, user] of this.users) {
      if (user._id === userId) {
        const updatedUser = {
          ...user,
          password: hashedPassword,
          updatedAt: new Date()
        };
        this.users.set(email, updatedUser);
        return updatedUser;
      }
    }
    return null;
  }

  // Task methods
  async createTask(taskData) {
    const newTask = {
      _id: `task-${this.taskIdCounter++}`,
      ...taskData,
      createdAt: new Date(),
      updatedAt: new Date(),
      subtasks: [],
      comments: []
    };

    this.tasks.set(newTask._id, newTask);
    return newTask;
  }

  async findTasksByUser(userId) {
    const userTasks = [];
    for (const task of this.tasks.values()) {
      if (task.assignedTo === userId) {
        userTasks.push(task);
      }
    }
    return userTasks;
  }

  async findTaskById(taskId) {
    return this.tasks.get(taskId) || null;
  }

  async updateTask(taskId, updateData) {
    const task = this.tasks.get(taskId);
    if (!task) return null;

    const updatedTask = {
      ...task,
      ...updateData,
      updatedAt: new Date()
    };

    this.tasks.set(taskId, updatedTask);
    return updatedTask;
  }

  async deleteTask(taskId) {
    return this.tasks.delete(taskId);
  }

  // Dashboard stats
  async getDashboardStats(userId) {
    const userTasks = await this.findTasksByUser(userId);
    
    const stats = {
      totalTasks: userTasks.length,
      completedTasks: userTasks.filter(t => t.status === 'completed').length,
      inProgressTasks: userTasks.filter(t => t.status === 'in-progress').length,
      todoTasks: userTasks.filter(t => t.status === 'todo').length,
      overdueTasks: userTasks.filter(t => 
        t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'completed'
      ).length,
      highPriorityTasks: userTasks.filter(t => 
        t.priority === 'high' || t.priority === 'urgent'
      ).length
    };

    return {
      stats,
      recentTasks: userTasks.slice(0, 5),
      upcomingTasks: userTasks
        .filter(t => t.dueDate && new Date(t.dueDate) > new Date())
        .slice(0, 5),
      completionRate: stats.totalTasks > 0 
        ? Math.round((stats.completedTasks / stats.totalTasks) * 100) 
        : 0
    };
  }
}

// Create singleton instance
const memoryDB = new MemoryDB();

module.exports = memoryDB;
