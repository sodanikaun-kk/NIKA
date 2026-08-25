import CourseCard from "./component/CourseCard";
import CourseList from "./component/CourseList";
import Footer from "./component/Footer";
import Header from "./component/Header";

function App() {
  return (
    <div className="container">
      {/* header */}
      <Header/>
      {/* courses */}

    <CourseList/>
      <Footer/>
    </div>
  );
}
export default App;
