const express = require('express');
const memoryDB = require('../utils/memoryDB');

const router = express.Router();

// Simple auth middleware for fallback mode
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }

  const token = authHeader.split(' ')[1];
  const jwt = require('jsonwebtoken');
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
};

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
router.get('/', authenticate, async (req, res) => {
  try {
    const tasks = await memoryDB.findTasksByUser(req.user.id);
    
    // Apply filters if provided
    let filteredTasks = tasks;
    const { status, priority, category, search } = req.query;
    
    if (status && status !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.status === status);
    }
    
    if (priority && priority !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.priority === priority);
    }
    
    if (category && category !== 'all') {
      filteredTasks = filteredTasks.filter(task => task.category === category);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredTasks = filteredTasks.filter(task => 
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower)
      );
    }

    // Calculate stats
    const stats = {
      todo: filteredTasks.filter(task => task.status === 'todo').length,
      'in-progress': filteredTasks.filter(task => task.status === 'in-progress').length,
      completed: filteredTasks.filter(task => task.status === 'completed').length,
      cancelled: filteredTasks.filter(task => task.status === 'cancelled').length
    };

    res.status(200).json({
      success: true,
      count: filteredTasks.length,
      stats: stats,
      data: filteredTasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
router.get('/:id', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
router.post('/', authenticate, async (req, res) => {
  try {
    const taskData = {
      ...req.body,
      assignedTo: req.user.id,
      createdBy: req.user.id,
      status: req.body.status || 'todo',
      priority: req.body.priority || 'medium',
      category: req.body.category || 'other'
    };

    const task = await memoryDB.createTask(taskData);

    res.status(201).json({
      success: true,
      data: task,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
router.put('/:id', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Check if user owns the task or is assigned to it
    if (task.assignedTo !== req.user.id && task.createdBy !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this task'
      });
    }

    const updatedTask = await memoryDB.updateTask(req.params.id, req.body);

    res.status(200).json({
      success: true,
      data: updatedTask,
      message: 'Task updated successfully'
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    // Check if user owns the task
    if (task.createdBy !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this task'
      });
    }

    await memoryDB.deleteTask(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Add comment to task
// @route   POST /api/tasks/:id/comments
// @access  Private
router.post('/:id/comments', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const comment = {
      id: `comment-${Date.now()}`,
      text: req.body.text,
      author: req.user.id,
      createdAt: new Date()
    };

    task.comments = task.comments || [];
    task.comments.push(comment);
    
    const updatedTask = await memoryDB.updateTask(req.params.id, task);

    res.status(201).json({
      success: true,
      data: updatedTask,
      message: 'Comment added successfully'
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Add subtask
// @route   POST /api/tasks/:id/subtasks
// @access  Private
router.post('/:id/subtasks', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const subtask = {
      id: `subtask-${Date.now()}`,
      title: req.body.title,
      completed: false,
      createdAt: new Date()
    };

    task.subtasks = task.subtasks || [];
    task.subtasks.push(subtask);
    
    const updatedTask = await memoryDB.updateTask(req.params.id, task);

    res.status(201).json({
      success: true,
      data: updatedTask,
      message: 'Subtask added successfully'
    });
  } catch (error) {
    console.error('Add subtask error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @desc    Toggle subtask completion
// @route   PUT /api/tasks/:id/subtasks/:subtaskId
// @access  Private
router.put('/:id/subtasks/:subtaskId', authenticate, async (req, res) => {
  try {
    const task = await memoryDB.findTaskById(req.params.id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const subtask = task.subtasks.find(st => st.id === req.params.subtaskId);
    if (!subtask) {
      return res.status(404).json({
        success: false,
        message: 'Subtask not found'
      });
    }

    subtask.completed = !subtask.completed;
    subtask.completedAt = subtask.completed ? new Date() : null;
    
    const updatedTask = await memoryDB.updateTask(req.params.id, task);

    res.status(200).json({
      success: true,
      data: updatedTask,
      message: 'Subtask updated successfully'
    });
  } catch (error) {
    console.error('Toggle subtask error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

module.exports = router;
