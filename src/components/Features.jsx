import React from "react";

const Features = () => {
  const features = [
    {
      id: 1,
      icon: "fa-truck",
      title: "ارسال رایگان",
      description: "برای خریدهای بالای 200 هزار تومان",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      id: 2,
      icon: "fa-shield-alt",
      title: "ضمانت اصالت",
      description: "تمام محصولات دارای مجوز و اصالت",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      id: 3,
      icon: "fa-headset",
      title: "مشاوره 24 ساعته",
      description: "پشتیبانی و مشاوره در تمام ساعات",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      id: 4,
      icon: "fa-undo",
      title: "بازگشت آسان",
      description: "امکان بازگشت کالا تا 7 روز",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">چرا داروکده؟</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`${feature.bgColor} p-6 rounded-lg text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2`}
            >
              <div className={`${feature.color} text-4xl mb-4`}>
                <i className={`fas ${feature.icon}`}></i>
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
