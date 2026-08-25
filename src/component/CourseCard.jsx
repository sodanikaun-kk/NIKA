import React from 'react'

function CourseCard({title, des, image, price}) {
  return (
      <div className="course-card">
          <img src={image} alt="" />
          <div>
            <h2>{title}</h2>
            <p>{des}</p>
            <p>{price}</p>
          </div>
        </div>
  );
}

export default CourseCard
