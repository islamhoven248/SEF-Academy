import React, { useEffect, useState } from "react";
import "./WhatsAppReviews.css";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppReviews() {
  const reviews = [
    {
      name: "Ahmed",
      message: "الخدمة كانت ممتازة جدًا والتعامل راقي ",
    },
    {
      name: "Sara",
      message: "انصح أي حد يتعامل معاكم ❤️ شكراً ليكم",
    },
    {
      name: "Omar",
      message: "أحلى تجربة تعاملت معاها ",
    },
    {
      name: "Nour",
      message: "التسليم كان أسرع من المتوقع ",
    },
    {
      name: "Hassan",
      message: "شغل نظيف وراقي جدًا، ربنا يوفقكم ",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, [reviews.length]);

  return (
    <section className="reviews-section">
      <h2 className="reviews-title">What Our Clients Say</h2>
      <div className="reviews-slider">
        {reviews.map((review, index) => (
          <div
            key={index}
            className={`review-card ${index === current ? "active" : ""}`}
          >
            <FaWhatsapp className="wa-icon" />
            <p className="review-message">"{review.message}"</p>
            <span className="review-name">- {review.name}</span>
          </div>
        ))}
      </div>
      <div className="dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === current ? "active" : ""}`}
            onClick={() => setCurrent(i)}
          ></span>
        ))}
      </div>
    </section>
  );
}
