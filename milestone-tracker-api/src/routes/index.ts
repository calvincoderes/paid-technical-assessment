import express from 'express';
import { milestoneRepository } from '../repositories/milestoneRepository.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Milestone Tracker API',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      milestones: '/api/milestones',
    },
  });
});

router.get('/milestones', async (req, res) => {
  try {
    const { status } = req.query;

    let milestones;
    if (status && typeof status === 'string') {
      milestones = await milestoneRepository.findByStatus(status);
    } else {
      milestones = await milestoneRepository.findAll();
    }

    res.json(milestones);
  } catch (error) {
    console.error('Error fetching milestones:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/milestones/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid milestone ID' });
    }

    const milestone = await milestoneRepository.findById(id);

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json({ milestone });
  } catch (error) {
    console.error('Error fetching milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/milestones', async (req, res) => {
  try {
    const { title, due_date, status } = req.body;

    if (!title || !due_date) {
      return res.status(400).json({
        error: 'Title and due_date are required',
      });
    }

    if (status && !['pending', 'in_progress', 'completed', 'overdue'].includes(status)) {
      return res.status(400).json({
        error: 'Invalid status. Must be one of: pending, in_progress, completed, overdue',
      });
    }

    const milestone = await milestoneRepository.create({
      title,
      due_date,
      status: status || 'pending',
    });

    res.status(201).json({
      message: 'Milestone created successfully',
      milestone,
    });
  } catch (error) {
    console.error('Error creating milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/milestones/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid milestone ID' });
    }

    const { title, due_date, status } = req.body;

    if (status && !['pending', 'in_progress', 'completed', 'overdue'].includes(status)) {
      return res.status(400).json({
        error: 'Invalid status. Must be one of: pending, in_progress, completed, overdue',
      });
    }

    const milestone = await milestoneRepository.update(id, {
      title,
      due_date,
      status,
    });

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json({
      message: 'Milestone updated successfully',
      milestone,
    });
  } catch (error) {
    console.error('Error updating milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/milestones/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid milestone ID' });
    }

    const deleted = await milestoneRepository.delete(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json({ message: 'Milestone deleted successfully' });
  } catch (error) {
    console.error('Error deleting milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;