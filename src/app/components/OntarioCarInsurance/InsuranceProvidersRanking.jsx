"use client";
import React from "react";

const InsuranceProvidersRanking = () => {
  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        {/* First Section: Top Car Insurance Providers */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Aviva, Northbridge, and Wawanesa are the top car insurance providers
          </h2>
          <p className="text-gray-600 mb-4">
            CAA Insurance scored the highest overall. According to our survey, it is a leader in trustworthiness, product lineup, customer service, and concern for the environment, all while providing low rates to customers.
          </p>
          <p className="text-gray-600 mb-4">
            Drivers also endorse runners-up Northbridge and Wawanesa.
          </p>
          <p className="text-gray-600 mb-4">
            Northbridge customers score the company highly for their claims service, noting that claims agents are proactive and knowledgeable.
          </p>
          <p className="text-gray-600 mb-4">
            Wawanesa's customer portal and app are also well received. Plus, policyholders trust Wawanesa to handle claims efficiently.
          </p>
        </div>

        {/* Second Section: How We Got This Ranking */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">How we got this ranking</h2>
          <p className="text-gray-600 mb-4">
            Customer reviews abound online, but they only capture one person’s experience.
          </p>
          <p className="text-gray-600 mb-4">
            To accurately measure how most consumers feel about Canada’s leading insurance providers, you need a much larger sample size.
          </p>
          <p className="text-gray-600 mb-4">
            That’s why RATESDOTCA surveyed 8,875 drivers in Ontario and Alberta, asking them to rate their insurance company’s performance in various areas. Nabbing a high score meant the insurer eligible for three awards:{" "}
            <strong>Best Overall</strong>, <strong>Most Trustworthy</strong>, and{" "}
            <strong>Best Auto Claims Experience</strong>. Below are the criteria customers used to rate their insurer:
          </p>

          {/* Bullet Points List */}
          <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6">
            <li>
              <strong>Trustworthiness:</strong> This section assessed whether an insurance company provides good value for the premiums charged and whether their products meet the current needs of drivers.
            </li>
            <li>
              <strong>Claims experience:</strong> We asked drivers how easy filing a claim is with a company and asked them to rate the service they received. For example, did they do a good job of outlining next steps, and was it resolved in a timely manner?
            </li>
            <li>
              <strong>Policy documents:</strong> We asked whether Canada’s insurers make it easy to understand what coverages are (and are not) included in a policy and whether they make it clear who you should contact in different situations.
            </li>
            <li>
              <strong>Billing statements:</strong> We wanted to know if the bills issued by Canada’s insurers are easy or crazy-making. For example, is the premium amount and payment schedule clearly outlined?
            </li>
            <li>
              <strong>Customer portal/app:</strong> The design of an app can make or break your opinion about your insurance company. We asked customers whether their insurer’s app makes it easy to find and complete a task.
            </li>
          </ul>

          {/* Conclusion */}
          <p className="text-gray-600">
            We took the scores for each category and found the average score to determine the best overall score, with a margin of error of +/- 1.01%. Learn more about the{" "}
            <a href="#" className="text-red-600 underline">methodology</a> we used.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InsuranceProvidersRanking;
