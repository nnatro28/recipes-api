const Category = require('../models/Category')

const createCategory = async (req, res) => {
    try {
        const newCategory = await Category.create(req.body);
        res.status(201).json(newCategory)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

const getAllCategories = async (req, res) => {
    try {
        const allCategories = await Category.find();
        res.status(200).json(allCategories)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.find(req.params.id);
        if (!category) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(category)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

const updateCategory  = async (req, res) => {
    try {
        const updatedCategory = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true },
        );
        if (!updatedCategory) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(updatedCategory)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

const deleteCategory  = async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(req.params.id);
        if (!deletedCategory) {
            res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(deletedCategory)
    } catch (error) {
        res.status(400).json(
            {message: error.message},
        )
    }
}

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
}