import MenuItem from "../models/MenuItem.js";

export const getMenu = async (req, res, next) => {
  try {
    const { category, availability, minPrice, maxPrice } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (availability) filter.isAvailable = availability === "true";
    if (minPrice || maxPrice)
      filter.price = {
        ...(minPrice && { $gte: minPrice }),
        ...(maxPrice && { $lte: maxPrice }),
      };

    const items = await MenuItem.find(filter);
    res.json(items);
  } catch (error) {
    next(error);
  }
};

export const searchMenu = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    const results = await MenuItem.find({ $text: { $search: q } });
    res.json(results);
  } catch (error) {
    next(error);
  }
};

export const createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

export const updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const toggleAvailability = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Menu item not found" });
    item.isAvailable = !item.isAvailable;
    await item.save();
    res.json(item);
  } catch (error) {
    next(error);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};
