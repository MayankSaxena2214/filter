import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import axios from "axios";
import { Input } from "./ui/input";
import toast from "react-hot-toast";
import { Button } from "./ui/button";

const NewProduct = ({ open, setOpen }) => {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    productType: "",
    attributes: {}
  });

  const [attributeSearch, setAttributeSearch] = useState("");
  const [attributes, setAttributes] = useState([]);
  const [selectedAttribute, setSelectedAttribute] = useState(null);
  const [attributeValue, setAttributeValue] = useState("");

  console.log("Product.attrbutes is:",product.attributes);
  const fetchAttributes = async () => {
    const { data } = await axios.get(
      `http://localhost:7000/api/v1/attribute?search=${attributeSearch}`
    );
    setAttributes(data?.data || []);
  };

  useEffect(()=>{
    fetchAttributes();
  },[]);

  useEffect(() => {
     fetchAttributes();
  }, [attributeSearch]);

  const createAttribute = async () => {
    const { data } = await axios.post(
      `http://localhost:7000/api/v1/attribute`,
      {
        label: attributeSearch,
        key: attributeSearch.toLowerCase().replace(/\s+/g, "_"),
        dataType: "string"
      }
    );
    setAttributes([data.data, ...attributes]);
    setSelectedAttribute(data.data);
  };

  const addAttributeToProduct = () => {
    if (!selectedAttribute || !attributeValue) return;

    setProduct(prev => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [selectedAttribute.key]: attributeValue
      }
    }));

    setSelectedAttribute(null);
    setAttributeValue("");
    setAttributeSearch("");
  };

  const createProduct = async () => {
    try {
        await axios.post(`http://localhost:7000/api/v1/product`, product);
    setOpen(false);
        toast.success("Product creatd successfully");
    } catch (error) {
        console.log("Error in creating hte product",error);
        toast.error(error?.response?.data?.message || error?.message || "Error in creating the product");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[80vw] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Product</DialogTitle>
          <DialogDescription>Create a new product</DialogDescription>
        </DialogHeader>

        {/* BASIC INFO */}
        <Input
          placeholder="Product Name"
          value={product.name}
          onChange={e => setProduct({ ...product, name: e.target.value })}
        />

        <Input
          placeholder="Category"
          value={product.category}
          onChange={e => setProduct({ ...product, category: e.target.value })}
        />

        <Input
          placeholder="Product Type"
          value={product.productType}
          onChange={e => setProduct({ ...product, productType: e.target.value })}
        />

        {/* ATTRIBUTE SECTION */}
        <hr />

        <Input
          placeholder="Search attribute"
          value={attributeSearch}
          onChange={e => setAttributeSearch(e.target.value)}
        />

        <div className="flex flex-wrap items-center gap-3">
            {attributes.map(attr => (
          <div
            key={attr._id}
            onClick={() => setSelectedAttribute(attr)}
            style={{ cursor: "pointer" }}
            className="bg-gray-200 border p-2 rounded-md "
          >
            {attr.label}
          </div>
        ))}
        </div>

        {attributeSearch && attributes.length === 0 && (
          <button onClick={createAttribute}>
            Create "{attributeSearch}"
          </button>
        )}

        {selectedAttribute && (
          <>
            <Input
              placeholder={`Enter ${selectedAttribute.label}`}
              value={attributeValue}
              onChange={e => setAttributeValue(e.target.value)}
            />
            <Button onClick={addAttributeToProduct}>Add Attribute</Button>
          </>
        )}


        <div className="flex flex-col gap-3">
            <div>Added Attributes</div>
            <div className="flex flex-wrap items-center gap-3">
                {
                    Object.entries(product.attributes).map(([key,value])=>{
                        return <div key={key} className="flex items-center bg-gray-200 rounded-md gap-3 p-2">
                            <div>{key}</div>
                            <div>{value}</div>
                        </div>
                    })
                }
            </div>
        </div>
        <Button onClick={createProduct}>Create Product</Button>
      </DialogContent>
    </Dialog>
  );
};

export default NewProduct;
