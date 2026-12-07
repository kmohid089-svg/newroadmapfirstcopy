
function App() {

  const students = [
    {
      name: "Mohid",
      age: 16,
      course: "React"
    },
    {
      name: "Ali",
      age: 17,
      course: "JavaScript"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-3xl font-bold text-center mb-8">
        My Students
      </h1>

      <div className="flex justify-center gap-5 flex-wrap">

        {students.map((student, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md w-64"
          >
            <h2 className="text-xl font-bold text-gray-800">
              {student.name}
            </h2>

            <p className="text-gray-500 mt-2">
              Age: {student.age}
            </p>

            <p className="text-blue-600 font-medium mt-2">
              Course: {student.course}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;
