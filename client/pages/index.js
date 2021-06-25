import { useState, useEffect } from "react";
import axios from "axios";
import CourseCard from "../components/cards/CourseCard";
import { Form, InputGroup, FormControl } from 'react-bootstrap'
import { useHistory } from 'react-router-dom';

const Index = () => {
  const [courses, setCourses] = useState([]);
  const [final, setFinal] = useState([]);
  const history = useHistory();
  const [search, setSearch] = useState("");
  const [value, setValue] = useState(0);

  useEffect(() => {
    const fetchCourses = async () => {
      const { data } = await axios.get("/api/courses");
      setCourses(data);
      setFinal(data)
      // console.log(data)
    };
    fetchCourses();
  }, []);

  // useEffect(() => {
  //   setFinal([])
  //   const temp = courses.filter((cat) => cat.name.toLowerCase().includes(search) === true)
  //   setFinal(temp)
  //   console.log(final)
  // }, [search])

  useEffect(() => {

  }, [value])



  const submitHandler = (e) => {
    e.preventDefault()
    setFinal([])
    const temp = courses.filter((cat) => cat.name.toLowerCase().includes(search.toLowerCase()) === true)
    console.log(search)
    console.log(temp)
    setFinal(temp)
    setValue((value) => value + 1)
  }



  return (
    <>
      <div>

        <Form inline onSubmit={submitHandler}>
          <InputGroup>
            <InputGroup.Prepend onClick={submitHandler}>
              <InputGroup.Text id="basic-addon1">Search</InputGroup.Text>
            </InputGroup.Prepend>
            <FormControl onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              aria-label="search"
              aria-describedby="basic-addon1"
            />
          </InputGroup>
        </Form>


      </div>


      {/* <h1 className="jumbotron text-center bg-primary square">
        Online Education Marketplace
      </h1> */}
      <div className="container-fluid">
        <div className="row">
          {/* {console.log(courses)} */}
          {final.map((course) => (
            <div key={course._id} className="col-md-4">
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// export async function getServerSideProps() {
//   const { data } = await axios.get(`${process.env.API}/courses`);
//   return {
//     props: {
//       courses: data,
//     },
//   };
// }

export default Index;
