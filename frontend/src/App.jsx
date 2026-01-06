import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import NewProduct from "./components/NewProduct";

const App = () => {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({});
  const [pagination, setPagination] = useState(null);

  const [search, setSearch] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({});
  const [page, setPage] = useState(1);

  const [newProductModal, setNewProductModal] = useState(false);

  const fetchProducts = async () => {
    const params = { page, search, ...appliedFilters };
    const { data } = await axios.get(
      "http://localhost:7000/api/v1/product",
      { params }
    );

    setProducts(data.products);
    setFilters(data.filters);
    setPagination(data.pagination);
  };

  useEffect(() => {
    fetchProducts();
  }, [search, appliedFilters, page]);

  const toggleFilter = (key, value) => {
    setPage(1);
    setAppliedFilters(prev => {
      if (prev[key] === value) {
        const updated = { ...prev };
        delete updated[key];
        return updated;
      }
      return { ...prev, [key]: value };
    });
  };

  return (
    <div className="flex flex-col gap-8 p-10">
      {newProductModal && (
        <NewProduct open={newProductModal} setOpen={setNewProductModal} />
      )}

      <div className="flex items-center justify-between">
        <div className="text-xl font-semibold">All Products</div>

        <div className="flex items-center gap-3">
          <Input
            placeholder="Search products"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <Button onClick={() => setNewProductModal(true)}>
            <PlusCircle />
          </Button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* FILTERS */}
        <div className="w-64 border rounded-lg p-4 space-y-4">
          <h3 className="font-semibold">Filters</h3>

          {Object.entries(filters).map(([key, values]) => (
            <div key={key} className="space-y-2">
              <div className="font-medium capitalize">{key}</div>

              {values.map(value => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={appliedFilters[key] === value}
                    onChange={() => toggleFilter(key, value)}
                  />
                  <span>{String(value)}</span>
                </label>
              ))}
            </div>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map(product => (
              <div
                key={product._id}
                className="border rounded-lg p-4 space-y-2"
              >
                <div className="font-semibold">{product.name}</div>
                <div className="text-sm text-gray-500">
                  {product.category} · {product.productType}
                </div>

                <div className="text-sm space-y-1">
                  {Object.entries(product.attributes).map(([k, v]) => (
                    <div key={k}>
                      <strong>{k}:</strong> {String(v)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          {pagination && (
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
              >
                Prev
              </Button>

              <span>
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <Button
                variant="outline"
                disabled={page === pagination.totalPages}
                onClick={() => setPage(p => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
