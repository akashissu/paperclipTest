import React from 'react';

const KnowledgeBaseSection = ({ articles = [] }) => {
  return (
    <section className="knowledge-base-section">
      <h2>Knowledge Base</h2>
      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <h3>{article.title}</h3>
            <p>{article.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default KnowledgeBaseSection;