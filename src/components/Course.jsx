
function FreeCourse({Courses}){
   
    return (
     <>
        <h2>Free Course</h2>
        {
            Courses.map((course)=>(
                <div key={course.id}>
                <p>{course.id}</p>
                <h3>{course.title}</h3>
                <h2>{course.name}</h2>
                </div>

            ))
        }

     </>
    )

    
}

function PaidCourse({Courses}){
    
    return(
        <>
        <h2>Paid Course</h2>
        {
            Courses.map((course)=> (
                <div key={course.id}>
                <p>{course.id}</p>
                <h3>{course.title}</h3>
                <h2>{course.name}</h2>
                </div>

            ))
        }
        </>
    )
}

function Course(){
    const freeCourse=[
        {
                id: 1,
                title:"HTML, CSS",
                name:"Ankit"
        },

        {
                id: 2,
                title:"JavaScript",
                name:"Ankush"
        }
    ]

    const paidCourse=[
        {
                id: 1,
                title:"ReactJs",
                name:"Kundan"
        },

        {
                id: 2,
                title:"Node js",
                name:"Aarti"
        }
    ]
    return (
        <> 
     <PaidCourse Courses={paidCourse}/>    
    <div>Course!</div>
    <FreeCourse Courses={freeCourse}/>
    </>
    )

}

export default Course;