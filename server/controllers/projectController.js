const Project = require('../models/Project');
const mongoose = require('mongoose');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// @desc  Get all projects
// @route GET /api/projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Get single project
// @route GET /api/projects/:id
const getProjectById = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  }
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc  Create a project
// @route POST /api/projects
const createProject = async (req, res) => {
  try {
    const { title, description, technologies, imageUrl, githubUrl, liveUrl } = req.body;
    const project = await Project.create({ title, description, technologies, imageUrl, githubUrl, liveUrl });
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc  Update a project
// @route PUT /api/projects/:id
const updateProject = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  }
  try {
    const { title, description, technologies, imageUrl, githubUrl, liveUrl } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (technologies !== undefined) updates.technologies = technologies;
    if (imageUrl !== undefined) updates.imageUrl = imageUrl;
    if (githubUrl !== undefined) updates.githubUrl = githubUrl;
    if (liveUrl !== undefined) updates.liveUrl = liveUrl;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc  Delete a project
// @route DELETE /api/projects/:id
const deleteProject = async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid project ID' });
  }
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json({ message: 'Project removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject };
