import React from 'react'
import CourseCard from './CourseCard'
function CourseList() {
  return (
    <div className="courses">
       <CourseCard title="Book 1" des="description Book 1" image="image.png" price="$20"/>
       <CourseCard title="Book 2" des="description Book 2" image="image.png" price="$40"/>
       <CourseCard title="Book 3" des="description Book 3" image="image.png" price="$20"/>
       <CourseCard title="Book 4" des="description Book 4" image="image.png" price="$100"/>
    
      {/*props*/}
    </div>
  )
}

export default CourseList