


function Home() {
  return (
    <div className="w-full">


      
     {/* Carousel Section */}
<div className="carousel w-full h-[400px]">
  
  <div id="slide1" className="carousel-item relative w-full">
    <img
      src="https://picsum.photos/1200/400?1"
      className="w-full object-cover"
    />
    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
      <a href="#slide3" className="btn btn-circle">❮</a>
      <a href="#slide2" className="btn btn-circle">❯</a>
    </div>
  </div>

  <div id="slide2" className="carousel-item relative w-full">
    <img
      src="https://picsum.photos/1200/400?2"
      className="w-full object-cover"
    />
    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
      <a href="#slide1" className="btn btn-circle">❮</a>
      <a href="#slide3" className="btn btn-circle">❯</a>
    </div>
  </div>

  <div id="slide3" className="carousel-item relative w-full">
    <img
      src="https://picsum.photos/1200/400?3"
      className="w-full object-cover"
    />
    <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
      <a href="#slide2" className="btn btn-circle">❮</a>
      <a href="#slide1" className="btn btn-circle">❯</a>
    </div>
  </div>

</div>






      {/* Hero Section */}
   
  
      
<section className="w-full bg-gradient-to-r from-blue-900 to-blue-700 py-28 px-6 text-center">
  <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
    ABC Public School
  </h1>
  <p className="text-blue-100 text-base md:text-lg max-w-xl mx-auto">
    Learning Today, Leading Tomorrow
  </p>
</section>

      {/* <section className="w-full min-h-screen bg-blue-50 flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-4xl md:text-5xl font-semibold mb-3 text-blue-900">
          ABC Public School
        </h1>
        <p className="text-gray-600 text-base md:text-lg">
          Learning Today, Leading Tomorrow
        </p>
      </section> */}

      {/* Welcome Section */}
      {/* <section className="w-full bg-white text-center py-16 px-6">
        <h2 className="text-2xl md:text-3xl mb-4 text-gray-800">
          Welcome to Our School
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          We focus on quality education and overall development of students
          through academic excellence, discipline, and values.
        </p>
      </section> */}

      {/* Welcome Section – STRONG DIFFERENT LOOK */}
      {/* Welcome Section – PREMIUM & BALANCED */}
<section className="w-full bg-white py-24 px-6 relative">

  {/* subtle background layer */}
  <div className="absolute inset-0 bg-blue-900 opacity-5"></div>

  <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">

    {/* LEFT – Welcome Card */}
    <div className="bg-white p-10 rounded-xl shadow-lg border-l-4 border-blue-900 flex flex-col justify-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
        Welcome to Our School
      </h2>

      <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
        ABC Public School is dedicated to nurturing young minds through
        quality education, strong values, and a supportive learning
        environment that helps students grow academically and personally.
      </p>

      <button className="w-fit bg-blue-900 text-white px-6 py-3 rounded hover:bg-blue-800 transition">
        Learn More
      </button>
    </div>

    {/* RIGHT – Why Choose Card */}
    <div className="bg-blue-50 p-10 rounded-xl shadow-lg flex flex-col justify-center">
      <h3 className="text-xl font-semibold mb-4 text-blue-900">
        Why Choose ABC Public School?
      </h3>

      <ul className="space-y-3 text-gray-700 list-disc pl-5">
        <li>Student-centric learning approach</li>
        <li>Experienced and caring faculty</li>
        <li>Focus on academics and moral values</li>
        <li>Safe and disciplined campus</li>
      </ul>
    </div>

  </div>
</section>


      {/* Highlights Section – PROFESSIONAL */}
      <section className="w-full bg-gray-100 py-16 px-6">
        <h2 className="text-2xl md:text-3xl text-center mb-10 text-gray-800">
          School Highlights
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">
              Experienced Teachers
            </h3>
            <p className="text-gray-600">
              Qualified faculty ensuring quality learning and guidance.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">
              Safe Campus
            </h3>
            <p className="text-gray-600">
              Secure and disciplined environment for students.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold mb-3 text-blue-900">
              Modern Classrooms
            </h3>
            <p className="text-gray-600">
              Smart classrooms with modern teaching tools.
            </p>
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="w-full text-center py-16 px-6 bg-blue-900">
        <h2 className="text-2xl md:text-3xl mb-4 text-white">
          Admissions Open
        </h2>
        <p className="text-blue-100 mb-6">
          Enroll your child today for a brighter future.
        </p>
        <button className="bg-white text-blue-900 px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
          Apply Now
        </button>
      </section>

    </div>
  );
}

export default Home;




// function Home() {
//   return (
//     <div className="w-full">

//       {/* Hero Section */}
//       <section className="w-full min-h-screen bg-blue-50 flex flex-col justify-center items-center text-center px-5">
//         <h1 className="text-4xl md:text-5xl font-semibold mb-3">
//           ABC Public School
//         </h1>
//         <p className="text-gray-600 text-base md:text-lg">
//           Learning Today, Leading Tomorrow
//         </p>
//       </section>

//       {/* Welcome Section */}
//       <section className="w-full text-center py-14 px-5">
//         <h2 className="text-2xl md:text-3xl mb-3">
//           Welcome to Our School
//         </h2>
//         <p className="text-gray-600 max-w-2xl mx-auto">
//           We focus on quality education and overall development of students.
//         </p>
//       </section>

//       {/* Highlights Section */}
//       <section className="w-full py-14 px-5">
//         <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">

//           {/* Circle */}
//           <div className="w-36 h-36 bg-black rounded-full"></div>

//           {/* Text */}
//           <div>
//             <h2 className="text-2xl mb-3">School Highlights</h2>
//             <ul className="list-disc pl-5 space-y-2 text-gray-700">
//               <li>Experienced Teachers</li>
//               <li>Safe Campus</li>
//               <li>Modern Classrooms</li>
//             </ul>
//           </div>

//         </div>
//       </section>

//       {/* Call To Action */}
//       <section className="w-full text-center py-14 px-5 bg-gray-100">
//         <h2 className="text-2xl mb-4">Admissions Open</h2>
//         <button className="bg-blue-900 text-white px-6 py-3 rounded hover:bg-blue-800 transition">
//           Apply Now
//         </button>
//       </section>

//     </div>
//   );
// }

// export default Home;





// import "./Home.css";

// function Home() {
//   return (
//     <div className="home">

//       {/* Hero Section */}
//       <section className="hero">
//         <h1>ABC Public School</h1>
//         <p>Learning Today, Leading Tomorrow</p>
//       </section>

//       {/* Welcome Section */}
//       <section className="welcome">
//         <h2>Welcome to Our School</h2>
//         <p>
//           We focus on quality education and overall development of students.
//         </p>
//       </section>

//       {/* Highlights Section */}
//       <section className="highlights">
//         <div className="highlight-box">
//           <div className="circle"></div>

//           <div className="highlight-text">
//             <h2>School Highlights</h2>
//             <ul>
//               <li>Experienced Teachers</li>
//               <li>Safe Campus</li>
//               <li>Modern Classrooms</li>
//             </ul>
//           </div>
//         </div>
//       </section>

//       {/* Call To Action */}
//       <section className="cta">
//         <h2>Admissions Open</h2>
//         <button>Apply Now</button>
//       </section>

//     </div>
//   );
// }

// export default Home;
