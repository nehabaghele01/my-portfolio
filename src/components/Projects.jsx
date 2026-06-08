function Projects(){


const projects=[


{
title:"PocketWise - Personal Finance Tracker",

desc:
"Responsive personal finance application that helps users track income, expenses, categorize transactions and visualize financial insights using interactive charts.",

tech:
"HTML | CSS | JavaScript | Chart.js",

github:
"https://github.com/nehabaghele01/PocketWise-Personal-Finance-Tracker"

},



{
title:"Airbnb Clone - Full Stack",

desc:
"Full-stack rental platform with user authentication, property listing, image upload, reviews and secure routes for users.",

tech:
"MongoDB | Express.js | Node.js | EJS | JavaScript",

github:
"https://github.com/nehabaghele01/MAJORPROJECT-FULLSTACK"

},




{
title:"Restaurant Management System",

desc:
"Full-stack web application for managing restaurant operations, menu management and backend APIs with database integration.",

tech:
"Node.js | Express.js | MongoDB | JavaScript",

github:
"https://github.com/nehabaghele01/restaurant-management-system-fullstack"

},




{
title:"Luxury Real Estate Rentals",

desc:
"Modern responsive real estate interface with property listings, reusable components and clean user experience.",

tech:
"React | JavaScript | CSS",

github:
"https://github.com/nehabaghele01/luxury-real-estate-rentals-react"

}



]




return(


<section id="projects" className="projects">


<div className="projects-container">



<h2>
Featured Projects
</h2>




<div className="project-grid">



{
projects.map((project,index)=>(


<div 
className="project-card"
key={index}
>



<h3>
{project.title}
</h3>




<p>
{project.desc}
</p>




<div className="project-tech">

{project.tech}

</div>





<a

href={project.github}

target="_blank"

rel="noopener noreferrer"

className="project-btn"

>

View Code →

</a>




</div>


))

}




</div>


</div>


</section>



)

}


export default Projects;