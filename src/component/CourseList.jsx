import React from 'react'
import CourseCard from './CourseCard'
import { courses } from "../data/courses"
function CourseList() {
  return (
    <div className="courses">
       {/* course card */}
       {
        courses.map((course) => (
          <CourseCard
          key={course.id}
          title={course.title}
          des={course.description}
          image={course.image_url}
          price={course.price}
          soldOut={course.soldOut}
          />
        ))
       }
    
      {/*props*/}
    </div>
  )
}

export default CourseList