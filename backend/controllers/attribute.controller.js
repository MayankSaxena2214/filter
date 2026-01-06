import { Attribute } from "../models/attribute.model.js"

export const getAttributes = async (req, res, next) => {
  try {
    let { page = 1, limit = 10, search } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const filter = {};

    // 🔍 SEARCH LOGIC
    if (search) {
      filter.$or = [
        { key: { $regex: search, $options: "i" } },
        { label: { $regex: search, $options: "i" } }
      ];
    }

    const skip = (page - 1) * limit;

    const [attributes, total] = await Promise.all([
      Attribute.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ label: 1 })
        .lean(),

      Attribute.countDocuments(filter)
    ]);

    return res.status(200).json({
      success: true,
      message: "Attributes fetched successfully",
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      },
      data: attributes
    });
  } catch (error) {
    console.error("Error fetching attributes:", error);
    res.status(500).json({
      success: false,
      message: error?.message || "Server error"
    });
  }
};


export const createAttribute = async (req, res, next) => {
    try {
        const { key, label, dataType } = req.body;
        const attribute = await Attribute.create({
            key: key,
            label: label,
            dataType
        });
        return res.status(200).json({
            success: true,
            message: "Attributes fetched successfully",
            data: attribute
        });
    } catch (error) {
        console.error("Error fetching attributes:", error);
        res.status(500).json({ message: error?.message || error?.msg || "Server error" });
    }
}


