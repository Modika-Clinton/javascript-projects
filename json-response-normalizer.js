"use strict";

//Function to filter published articles.
function getPublishedArticles(response) {
    return response.data.filter(article =>
        article.status === "published");
}

//Function that gives a summary of the article.
function toArticleSummary(article) {
  return {
    id: article.id,
    title: article.title,
    authorName: article.author.name,
    views: article.stats.views
  };
}

//Function that normalize the summary of published articles.
function normalizeArticles(response) {
  return getPublishedArticles(response)
        .map(toArticleSummary);
}

//Sample checks
const apiResponse = {
  data: [
    {
      id: 'a1',
      title: 'Learning JavaScript',
      status: 'published',
      author: { name: 'Ava Stone' },
      stats: { views: 1200 },
    },
    {
      id: 'a2',
      title: 'Draft Notes',
      status: 'draft',
      author: { name: 'Noah Kim' },
      stats: { views: 50 },
    },
    {
      id: 'a3',
      title: 'Async Basics',
      status: 'published',
      author: { name: 'Mina Patel' },
      stats: { views: 900 },
    },
  ],
  meta: {
    total: 3,
  },
};

// Convert JavaScript object into JSON string
const jsonData = JSON.stringify(apiResponse);

// Convert JSON string back into JavaScript object
const parsedResponse = JSON.parse(jsonData);

// Apply the normalized function
const normalizedArticles = normalizeArticles(parsedResponse);

//Constant that stores the original copy of the apiResponse
const originalCopy = structuredClone(apiResponse);

console.log(
    JSON.stringify(apiResponse) === JSON.stringify(originalCopy)
);

console.log(normalizeArticles(apiResponse));
console.log(getPublishedArticles(apiResponse).length);
console.log(toArticleSummary(apiResponse.data[0]));