import React from "react";
import {
  FaPalette,
  FaPills,
  FaDumbbell,
  FaBaby,
  FaStethoscope,
  FaLeaf,
  FaTooth,
  FaAppleAlt,
} from "react-icons/fa";

const CategoryMenu = () => {
  const categories = [
    {
      id: 1,
      name: "آرایشی بهداشتی",
      icon: <FaPalette className="text-pink-500" />,
      color: "bg-pink-100",
    },
    {
      id: 2,
      name: "مکمل غذایی",
      icon: <FaPills className="text-green-500" />,
      color: "bg-green-100",
    },
    {
      id: 3,
      name: "مکمل ورزشی",
      icon: <FaDumbbell className="text-orange-500" />,
      color: "bg-orange-100",
    },
    {
      id: 4,
      name: "مادر و کودک",
      icon: <FaBaby className="text-purple-500" />,
      color: "bg-purple-100",
    },
    {
      id: 5,
      name: "داروهای گیاهی",
      icon: <FaLeaf className="text-green-600" />,
      color: "bg-green-50",
    },
    {
      id: 6,
      name: "مراقبت دندان",
      icon: <FaTooth className="text-blue-400" />,
      color: "bg-blue-50",
    },
    {
      id: 7,
      name: "مکمل کودکان",
      icon: <FaAppleAlt className="text-red-500" />,
      color: "bg-red-50",
    },
    {
      id: 8,
      name: "تجهیزات پزشکی",
      icon: <FaStethoscope className="text-blue-500" />,
      color: "bg-blue-100",
    },
  ];

  return (
    <section className="py-10">
      <h2 className="text-2xl font-bold text-center mb-8">دسته‌بندی محصولات</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`${category.color} rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 hover:shadow-md hover:scale-105`}
          >
            <div className="text-3xl mb-2">{category.icon}</div>
            <span className="text-sm font-medium text-center">
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryMenu;
