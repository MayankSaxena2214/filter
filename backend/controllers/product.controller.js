import { Product } from "../models/product.model.js";

export const createProduct = async (req, res, next) => {
    try {
        const {
            name,
            category,
            productType,
            attributes,
        } = req.body;

        const product = await Product.create({
            name,
            category,
            productType,
            attributes,
        });

        return res.status(200).json({
            success: true,
            message: "Product created successfully",
            product
        });
    } catch (error) {
        console.log("Error in creating product", error);
        return res.status(500).json({
            success: false,
            message: error?.message || error?.msg || "Error in creating the product"
        })

    }
}
const parseValue = (value) => {
  if (value === "true") return true;
  if (value === "false") return false;
  if (!isNaN(value)) return Number(value);
  return value;
};

const buildBaseQuery = (queryParams) => {
  const { category, productType, search, page, limit, ...rawFilters } = queryParams;
  const query = {};

  if (category) query.category = category;
  if (productType) query.productType = productType;

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  Object.keys(rawFilters).forEach((key) => {
    query[`attributes.${key}`] = parseValue(rawFilters[key]);
  });

  return query;
};

const getPaginatedProducts = async (query, page, limit) => {
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(query)
      .skip(skip)
      .limit(limit)
      .lean(),

    Product.countDocuments(query)
  ]);

  return {
    products,
    total,
    totalPages: Math.ceil(total / limit)
  };
};


const buildFilters = async (query) => {
  const filters = await Product.aggregate([
    { $match: query },
    {
      $project: {
        attributes: { $objectToArray: "$attributes" }
      }
    },
    { $unwind: "$attributes" },
    {
      $group: {
        _id: "$attributes.k",
        values: { $addToSet: "$attributes.v" }
      }
    }
  ]);

  return filters.reduce((acc, item) => {
    acc[item._id] = item.values;
    return acc;
  }, {});
};


export const getProducts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);

    const baseQuery = buildBaseQuery(req.query);

    const [productResult, filters] = await Promise.all([
      getPaginatedProducts(baseQuery, page, limit),
      buildFilters(baseQuery)
    ]);

    res.status(200).json({
      pagination: {
        page,
        limit,
        total: productResult.total,
        totalPages: productResult.totalPages
      },
      products: productResult.products,
      filters
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: error?.message || error?.msg || "Server error" });
  }
};
