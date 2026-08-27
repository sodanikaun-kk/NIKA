import React from 'react'

function CourseCard({title, des, image, price, soldOut}) {
  return (
      <div className={`course-card`}>
          <img src={image} alt="" className={soldOut ? "soldOut" : ""}/>
          <div>
            <h2>{title}</h2>
            <p>{des}</p>
            <p>{price}</p>
            <span>{soldOut ? "soldOut" : ""}</span>
          </div>
        </div>
  );
}

export default CourseCard
