"use client";
import React from "react";
import Image from "next/image";

// Sample article data
const articles = [
  {
    id: 1,
    title: "Going back to school? Here’s what you should know about insurance",
    summary:
      "As September nears, switch from summer fun to back-to-school prep. Remember to add car insurance to your to-do list!",
    imageSrc: "/bottom1.webp", // Replace with your image paths
    readTime: "4 mins read",
    author: "Hayley O.",
    date: "Aug.19.24",
  },
  {
    id: 2,
    title: "Sure, you can borrow my car — but are you insured?",
    summary:
      "Do you know if your auto insurance will cover a guest driver's collision?",
    imageSrc: "/bottom2.webp", // Replace with your image paths
    readTime: "3 mins read",
    author: "Arshi H.",
    date: "Aug.16.24",
  },
  {
    id: 3,
    title: "What is pay-as-you-go car insurance?",
    summary:
      "If you live in Ontario or Nova Scotia and drive fewer than 12,000 kilometres a year, consider a mileage-based insurance program to reduce your rate.",
    imageSrc: "/bottom3.webp", // Replace with your image paths
    readTime: "4 mins read",
    author: "Dave W.",
    date: "Jul.15.24",
  },
];

const LatestArticlesSection = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-12 -mb-7">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Latest auto insurance articles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <Image
                src={article.imageSrc}
                alt={article.title}
                className="w-full h-48 object-cover"
                width={600}
                height={400}
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.summary}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{article.readTime}</span>
                  <span>{article.author}</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestArticlesSection;
