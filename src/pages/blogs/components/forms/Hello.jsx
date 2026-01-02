import React, { useState, useEffect } from "react";

const Hello = ({addblog, type, onSubmit, datas, initialData = {} }) => {
  // Use initialData prop to populate the form for editing
  const [data, setData] = useState({
    title: "",
    subtitle: "",
    category: "",
    description: "",
    image: null,
  });

  // Update state when initialData changes (for edit mode)
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setData({
        title: initialData.title || "",
        subtitle: initialData.subtitle || "",
        category: initialData.category || "",
        description: initialData.description || "",
        image: initialData.image || null,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    const newValue = name === "image" ? files[0] : value;
    
    setData(prevData => ({
      ...prevData,
      [name]: newValue,
    }));
    
    // If datas prop exists (from parent), call it with updated data
    if (datas) {
      datas({ ...data, [name]: newValue });
    }
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (type === "create") {
    // For new blog creation
    addblog(data);
  } else if (type === "Edit") {
    // For editing blog with FormData
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("subtitle", data.subtitle || "");
    formData.append("category", data.category);
    formData.append("description", data.description);
    if (data.image) formData.append("image", data.image);

    onSubmit(formData);
  }
};

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{type} Blog</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            type="text"
            value={data.title}
            name="title"
            placeholder="Enter blog title"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
            onChange={handleChange}
          />
        </div>

        {/* Subtitle */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subtitle
          </label>
          <input
            type="text"
            value={data.subtitle}
            name="subtitle"
            placeholder="Enter blog subtitle"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            onChange={handleChange}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <input
            type="text"
            value={data.category}
            name="category"
            placeholder="Enter category"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
            onChange={handleChange}
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            name="description"
            rows="4"
            value={data.description}
            placeholder="Write your blog description..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
            onChange={handleChange}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Image
          </label>
          <input
            type="file"
            name="image"
            accept="image/*"
            className="w-full text-gray-700"
            onChange={handleChange}
          />
          {initialData.imageUrl && !data.image && (
            <p className="text-sm text-gray-500 mt-1">
              Current image: {initialData.imageUrl}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          {type === "Edit" ? "Update Blog" : "Submit Blog"}
        </button>
      </form>
    </div>
  );
};

export default Hello;